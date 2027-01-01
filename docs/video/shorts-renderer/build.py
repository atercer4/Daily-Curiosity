"""Build the single-file Shorts renderer page (index.html) from the sources in this folder.

Usage:
    python3 build.py [--check] [--out FILE] [NODE_MODULES_DIR]

NODE_MODULES_DIR must hold the three packages the page inlines:
    @fontsource/playfair-display, @fontsource/source-sans-3 and mp4-muxer@5.2.2
(see README.md). It defaults to tools/node_modules (npm ci in tools/).
The result is written to index.html next to this script, or to FILE with --out.
--check writes nothing: it exits 1 if the committed index.html differs from a fresh build.
"""
import base64
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
args = sys.argv[1:]
check = '--check' in args
args = [a for a in args if a != '--check']
out = os.path.join(HERE, 'index.html')
if '--out' in args:
    i = args.index('--out')
    if i + 1 >= len(args):
        sys.exit(__doc__)
    out = os.path.abspath(args[i + 1])
    del args[i:i + 2]
if len(args) > 1 or any(a.startswith('-') for a in args):
    sys.exit(__doc__)
NM = os.path.abspath(args[0] if args else os.path.join(HERE, 'tools', 'node_modules'))
for need in (os.path.join(NM, '@fontsource', 'playfair-display'), os.path.join(NM, '@fontsource', 'source-sans-3'),
             os.path.join(NM, 'mp4-muxer')):
    if not os.path.isdir(need):
        sys.exit('missing ' + need + '\n\n' + __doc__)

pf = os.path.join(NM, '@fontsource', 'playfair-display', 'files')
ss = os.path.join(NM, '@fontsource', 'source-sans-3', 'files')
muxer_js = os.path.join(NM, 'mp4-muxer', 'build', 'mp4-muxer.js')


def read(*p):
    with open(os.path.join(*p), encoding='utf-8') as f:
        return f.read()


def b64(p):
    with open(p, 'rb') as f:
        return base64.b64encode(f.read()).decode()


def noexp(js):
    # The modules export for Node tests; in the page they are plain scripts.
    return js.replace('if (typeof module', 'if (false && typeof module')


page = read(HERE, 'page.tpl.html')
mux = '/* mp4-muxer 5.2.2, MIT License, Copyright (c) 2023 Vanilagy */\n' + read(muxer_js)
scene = (noexp(read(SRC, 'scene.js')) + '\nvar DC_GRAIN = DC.makeGrain;\n'
         + noexp(read(SRC, 'engine.js')) + '\n'
         + noexp(read(SRC, 'drawings.js')).replace("require('./engine.js')", 'null') + '\n'
         + noexp(read(SRC, 'opening.js')) + '\n'
         + noexp(read(SRC, 'leads.js')) + '\n'
         + noexp(read(SRC, 'long.js')) + '\n'
         + 'var SHORT_LONG = (function () {\n' + noexp(read(SRC, 'short-full.js')) + '\nreturn SHORT;\n})();\n'
         + 'var SHORT_SHORT = (function () {\n' + noexp(read(SRC, 'short.js')) + '\nreturn SHORT;\n})();\n')
aud = noexp(read(SRC, 'audio.js')) + '\n' + noexp(read(SRC, 'sfx.js')) + '\n' + noexp(read(SRC, 'music.js'))
lib = json.dumps(json.loads(read(HERE, 'cards', 'approved-cards.json')),
                 ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
for x in (mux, scene, lib, aud):
    assert '</script' not in x.lower()

parts = {
    '__PF400I__': b64(os.path.join(pf, 'playfair-display-latin-400-italic.woff2')),
    '__PF700__': b64(os.path.join(pf, 'playfair-display-latin-700-normal.woff2')),
    '__SS400__': b64(os.path.join(ss, 'source-sans-3-latin-400-normal.woff2')),
    '__SS600__': b64(os.path.join(ss, 'source-sans-3-latin-600-normal.woff2')),
    '__SS700__': b64(os.path.join(ss, 'source-sans-3-latin-700-normal.woff2')),
    '__MUXER__': mux, '__SCENE__': scene, '__AUDIO__': aud, '__LIB__': lib,
}
for k, v in parts.items():
    assert page.count(k) == 1, k
    page = page.replace(k, v)

if check:
    with open(os.path.join(HERE, 'index.html'), encoding='utf-8') as f:
        same = f.read() == page
    print('index.html matches a fresh build' if same else 'index.html is out of date: run python3 build.py and commit it')
    sys.exit(0 if same else 1)
with open(out, 'w', encoding='utf-8', newline='\n') as f:
    f.write(page)
print('wrote', out, len(page), 'bytes')
