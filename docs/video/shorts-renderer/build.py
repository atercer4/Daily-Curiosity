"""Build the single-file Shorts renderer page (index.html) from the sources in this folder.

Usage:
    python3 build.py NODE_MODULES_DIR

NODE_MODULES_DIR must hold the three packages the page inlines:
    @fontsource/playfair-display, @fontsource/source-sans-3 and mp4-muxer@5.2.2
(see README.md). The result is written to index.html next to this script.
"""
import base64
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
if len(sys.argv) != 2:
    sys.exit(__doc__)
NM = os.path.abspath(sys.argv[1])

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
         + 'var SHORT_LONG = (function () {\n' + noexp(read(SRC, 'short-full.js')) + '\nreturn SHORT;\n})();\n'
         + 'var SHORT_SHORT = (function () {\n' + noexp(read(SRC, 'short.js')) + '\nreturn SHORT;\n})();\n')
aud = noexp(read(SRC, 'audio.js'))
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

out = os.path.join(HERE, 'index.html')
with open(out, 'w', encoding='utf-8') as f:
    f.write(page)
print('wrote', out, len(page), 'bytes')
