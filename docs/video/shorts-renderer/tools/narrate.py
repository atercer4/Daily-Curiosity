"""Read a Short's lines aloud with Kokoro, one WAV per line, for tools/voice.cjs to place.

Usage:
    python3 tools/narrate.py LINES.json OUT_DIR --model kokoro-v1.0.onnx --voices voices-v1.0.bin
                             [--voice af_heart] [--speed 0.9]  (the owner's pick, 31 Dec 2026)

LINES.json comes from `node tools/voice.cjs lines <card-id>`. Each line is read exactly as written there (the
card's own sentences, and the question without its braces), so the voice says what the captions show. Only how
they are said is helped along: years are read the usual way (1964 "nineteen sixty-four", 1901 "nineteen oh one",
2005 "two thousand five", 2015 "twenty fifteen", the 1830s "the eighteen thirties"), a range like 60–80% or a
ratio like 1:20 gets "to", a fraction 1/N is read "one N-th",
°F and °C are read as degrees Fahrenheit and Celsius, and the words in tools/pronounce.json (petrichor, Fresnel,
Seurat...) use their listed pronunciation instead of the reader's guess. --show prints how each line is said.
Writes OUT_DIR/NN-<line id>.wav (24 kHz mono, 16-bit) and OUT_DIR/clips.json (file, id, text, seconds,
voice, speed).

Needs Python 3.10+, `pip install kokoro-onnx soundfile` and Kokoro's two model files
(kokoro-v1.0.onnx and voices-v1.0.bin from the kokoro-onnx project's model-files-v1.0 release).
Kokoro-82M and its voices are under the Apache 2.0 licence, so the audio can be used commercially.
"""
import argparse
import json
import os
import re
import unicodedata



def trim(a, sr, floor=0.008, pad=0.03):
    import numpy as np
    """Cut the quiet lead-in and tail Kokoro leaves around a line, keeping 30 ms either side."""
    loud = np.where(np.abs(a) > floor)[0]
    if not len(loud):
        return a
    p = int(pad * sr)
    return a[max(0, loud[0] - p):min(len(a), loud[-1] + p)]


ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
        'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']


def two(n):
    return ONES[n] if n < 20 else TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')


def year_words(n):
    """A year the way people say it: 1964 nineteen sixty-four, 1900 nineteen hundred, 1901 nineteen oh one,
    2000 two thousand, 2005 two thousand five, 2015 twenty fifteen."""
    if 2000 <= n <= 2009:
        return 'two thousand' + (' ' + ONES[n - 2000] if n > 2000 else '')
    hi, lo = divmod(n, 100)
    return two(hi) + (' hundred' if lo == 0 else ' oh ' + ONES[lo] if lo < 10 else ' ' + two(lo))


def int_words(n):
    if n < 100:
        return two(n)
    for size, name in ((10 ** 9, 'billion'), (10 ** 6, 'million'), (1000, 'thousand'), (100, 'hundred')):
        if n >= size:
            hi, lo = divmod(n, size)
            return int_words(hi) + ' ' + name + (' ' + int_words(lo) if lo else '')


ORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}


def ordinal(words):
    head, _, last = words.rpartition(' ')
    pre, dash, end = last.rpartition('-')
    end = ORD.get(end) or (end[:-1] + 'ieth' if end.endswith('y') else end + 'th')
    return (head + ' ' if head else '') + pre + dash + end


def plural(words):
    w = words.rsplit(' ', 1)
    last = w[-1][:-1] + 'ies' if w[-1].endswith('y') else w[-1] + 's'
    return (w[0] + ' ' if len(w) > 1 else '') + last


YEAR = re.compile(r'(?<![\d,.])(1[0-9]\d\d|20\d\d)(s?)(?![\d%°])(?![,.]\d)')
RANGE = re.compile(r'(\d[\d,.]*)\s*[–-]\s*(?=\d)')
RATIO = re.compile(r'(?<![\d:])(\d+):(\d+)(?![\d:])')
FRACTION = re.compile(r'(?<![\d/])1/([\d,]+)')


def spoken(text):
    """The words to say for a line: the same words, with years, ranges and degrees written out as spoken."""
    t = text.replace('°F', ' degrees Fahrenheit').replace('°C', ' degrees Celsius')
    t = RANGE.sub(lambda m: m.group(1) + ' to ', t)
    t = RATIO.sub(lambda m: m.group(1) + ' to ' + m.group(2), t)
    t = FRACTION.sub(lambda m: 'one ' + ordinal(int_words(int(m.group(1).replace(',', '')))), t)
    t = YEAR.sub(lambda m: plural(year_words(int(m.group(1)))) if m.group(2) else year_words(int(m.group(1))), t)
    return t


def load_words(path):
    with open(path, encoding='utf-8') as f:
        words = json.load(f)['words']
    keys = sorted(words, key=len, reverse=True)
    pat = re.compile(r"(?<![\w‘’'])(" + '|'.join(re.escape(k) for k in keys) + r")((?:’|')s)?(?![\w‘’])", re.I)
    low = {unicodedata.normalize('NFC', k).lower(): v for k, v in words.items()}
    return pat, low


def phonemes(k, text, lang, pat, low):
    """Kokoro's phonemes for a line, with the listed words swapped in."""
    out, pos = [], 0
    for m in pat.finditer(text):
        if m.start() > pos:
            out.append(k.tokenizer.phonemize(text[pos:m.start()], lang))
        out.append(low[unicodedata.normalize('NFC', m.group(1)).lower()] + ('z' if m.group(2) else ''))
        pos = m.end()
    if pos < len(text):
        out.append(k.tokenizer.phonemize(text[pos:], lang))
    joined = ''
    for piece in (p.strip() for p in out):
        if not piece:
            continue
        joined += piece if (not joined or re.match(r'^[.,;:!?—)]', piece)) else ' ' + piece
    return joined


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('lines')
    ap.add_argument('out')
    ap.add_argument('--model', required=True)
    ap.add_argument('--voices', required=True)
    ap.add_argument('--voice', default='af_heart')
    ap.add_argument('--speed', type=float, default=0.9)  # owner's pick, 31 Dec 2026: af_heart at 0.9
    ap.add_argument('--words', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pronounce.json'))
    ap.add_argument('--show', action='store_true', help='print the spoken words and phonemes, make no audio')
    a = ap.parse_args()
    import numpy as np
    import soundfile as sf
    from kokoro_onnx import Kokoro
    pat, low = load_words(a.words)
    with open(a.lines, encoding='utf-8') as f:
        lines = json.load(f)['lines']
    k = Kokoro(a.model, a.voices)
    lang = 'en-gb' if a.voice.startswith('b') else 'en-us'
    os.makedirs(a.out, exist_ok=True)
    clips = []
    for n, ln in enumerate(lines):
        say = spoken(ln['text'])
        ph = phonemes(k, say, lang, pat, low)
        if a.show:
            print('%-12s %s\n%12s %s' % (ln['id'], say, '', ph))
            continue
        s, sr = k.create(ph, voice=a.voice, speed=a.speed, lang=lang, is_phonemes=True)
        s = trim(np.asarray(s, dtype=np.float32), sr)
        name = '%02d-%s.wav' % (n, re.sub(r'[^A-Za-z0-9.]+', '-', ln['id']))
        sf.write(os.path.join(a.out, name), s, sr, subtype='PCM_16')
        clips.append({'file': name, 'id': ln['id'], 'text': ln['text'], 'spoken': say, 'seconds': round(len(s) / sr, 3),
                      'voice': a.voice, 'speed': a.speed, 'rate': sr})
        print('%-12s %5.2f s  %s' % (ln['id'], len(s) / sr, ln['text']))
    if a.show:
        return
    with open(os.path.join(a.out, 'clips.json'), 'w', encoding='utf-8') as f:
        json.dump({'voice': a.voice, 'speed': a.speed, 'clips': clips}, f, indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()
