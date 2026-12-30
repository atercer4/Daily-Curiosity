"""Read a Short's lines aloud with Kokoro, one WAV per line, for tools/voice.cjs to place.

Usage:
    python3 tools/narrate.py LINES.json OUT_DIR --model kokoro-v1.0.onnx --voices voices-v1.0.bin
                             [--voice af_heart] [--speed 1.0]

LINES.json comes from `node tools/voice.cjs lines <card-id>`. Each line is read exactly as written there (the
card's own sentences, and the question without its braces), so the voice says what the captions show.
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

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro


def trim(a, sr, floor=0.008, pad=0.03):
    """Cut the quiet lead-in and tail Kokoro leaves around a line, keeping 30 ms either side."""
    loud = np.where(np.abs(a) > floor)[0]
    if not len(loud):
        return a
    p = int(pad * sr)
    return a[max(0, loud[0] - p):min(len(a), loud[-1] + p)]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('lines')
    ap.add_argument('out')
    ap.add_argument('--model', required=True)
    ap.add_argument('--voices', required=True)
    ap.add_argument('--voice', default='af_heart')
    ap.add_argument('--speed', type=float, default=1.0)
    a = ap.parse_args()
    with open(a.lines, encoding='utf-8') as f:
        lines = json.load(f)['lines']
    k = Kokoro(a.model, a.voices)
    lang = 'en-gb' if a.voice.startswith('b') else 'en-us'
    os.makedirs(a.out, exist_ok=True)
    clips = []
    for n, ln in enumerate(lines):
        s, sr = k.create(ln['text'], voice=a.voice, speed=a.speed, lang=lang)
        s = trim(np.asarray(s, dtype=np.float32), sr)
        name = '%02d-%s.wav' % (n, re.sub(r'[^A-Za-z0-9.]+', '-', ln['id']))
        sf.write(os.path.join(a.out, name), s, sr, subtype='PCM_16')
        clips.append({'file': name, 'id': ln['id'], 'text': ln['text'], 'seconds': round(len(s) / sr, 3),
                      'voice': a.voice, 'speed': a.speed, 'rate': sr})
        print('%-12s %5.2f s  %s' % (ln['id'], len(s) / sr, ln['text']))
    with open(os.path.join(a.out, 'clips.json'), 'w', encoding='utf-8') as f:
        json.dump({'voice': a.voice, 'speed': a.speed, 'clips': clips}, f, indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()
