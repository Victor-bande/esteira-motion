"""Baixa os assets CC0 do assets.json (Poly Haven) para assets/ · v1 · 06/12/2026 · motor-3d
uso: python3 baixar_assets.py [--res 1k]   (céu: HDR 1k para a luz + foto do céu 8k só da metade de cima para o fundo)"""
import json, os, sys, io, urllib.request
from urllib.parse import unquote
AQUI = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(AQUI, 'assets'); RES = sys.argv[sys.argv.index('--res') + 1] if '--res' in sys.argv else '1k'
man = json.load(open(os.path.join(AQUI, 'assets.json')))
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'esteira-motion-motor3d'})).read()
def baixa(u, p):
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(get(u)); print('  ', os.path.relpath(p, A), f'{os.path.getsize(p)/1e6:.1f} MB')
for nome in man['ceus']:
    f = json.loads(get('https://api.polyhaven.com/files/' + nome)); d = os.path.join(A, 'ceus', nome)
    baixa(f['hdri']['1k']['hdr']['url'], os.path.join(d, 'luz.hdr'))
    if not os.path.exists(os.path.join(d, 'fundo.jpg')):
        from PIL import Image
        Image.MAX_IMAGE_PIXELS = None; im = Image.open(io.BytesIO(get(f['tonemapped']['url']))).convert('RGB')
        im = im.resize((8192, 4096), Image.LANCZOS).crop((0, 0, 8192, 2304)); im.save(os.path.join(d, 'fundo.jpg'), quality=88); print('   fundo.jpg')
for nome in man['texturas']:
    f = json.loads(get('https://api.polyhaven.com/files/' + nome)); d = os.path.join(A, 'texturas', nome)
    for mapa, arq in [('Diffuse', 'cor.jpg'), ('nor_gl', 'normal.jpg'), ('arm', 'arm.jpg')]:
        if mapa in f: baixa(f[mapa]['2k']['jpg']['url'], os.path.join(d, arq))
for nome in man['modelos']:
    f = json.loads(get('https://api.polyhaven.com/files/' + nome)); g = f['gltf'][RES]['gltf']; d = os.path.join(A, 'modelos', nome)
    baixa(g['url'], os.path.join(d, unquote(g['url'].split('/')[-1])))
    for rel, inc in g.get('include', {}).items(): baixa(inc['url'], os.path.join(d, unquote(rel)))
print('ok', A)
