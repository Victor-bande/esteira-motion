# PLACA DE CURVAS · desenha, para os movimentos de câmera mais limpos, a VELOCIDADE medida quadro a quadro (pontos)
# sobre a curva do preset do Editor de Curvas que melhor a explica (linha) · uso: python3 placa-curvas.py todos-movimentos.csv <saida.png>
import sys, numpy as np, pandas as pd, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
sys.path.insert(0, __import__('os').path.dirname(__file__))
from curvas import C as CURVAS
M = pd.read_csv(sys.argv[1]); base = sys.argv[1].rsplit('/', 1)[0] if '/' in sys.argv[1] else '.'
M = M[(M.erro < .08) & (M.dur_q >= 12)].sort_values('erro')
esc = M.groupby('curva').head(4).head(24)
fig, ax = plt.subplots(4, 6, figsize=(24, 13)); fig.patch.set_facecolor('#141416')
nomes = {'V11': 'S10', 'V12': 'S11', 'V13': 'S12', 'V14': 'S13'}
for a, (_, r) in zip(ax.ravel(), esc.iterrows()):
    d = pd.read_csv(f"{base}/{r.video}-quadros.csv").iloc[r.ini:r.ini + r.dur_q]
    comp = {'zoom': np.log(d.cam_zoom.clip(.5, 2)) * 100, 'pan_x': d.cam_dx * 100, 'pan_y': d.cam_dy * 100, 'rot': d.cam_rot}[r.eixo].values
    v = np.abs(comp) / max(1e-9, np.abs(comp).sum()) * len(comp)  # velocidade normalizada (média = 1)
    x = np.linspace(0, 1, len(v)); xx = np.linspace(0, 1, 200); f = CURVAS[r.curva](xx); vf = np.gradient(f, xx)
    a.set_facecolor('#1d1d20'); a.plot(xx, vf, color='#8bd450', lw=2); a.scatter(x, v, s=10, color='#ffd24a', zorder=3)
    a.set_title(f"{nomes.get(r.video, r.video)} {r.t:.1f}s · {r.tipo} · {r.dur_s:.2f}s\n→ {r.curva.replace('_', ' ')} (erro {r.erro:.2f})", color='#ddd', fontsize=10)
    a.tick_params(colors='#777', labelsize=7); [s.set_color('#333') for s in a.spines.values()]; a.set_ylim(0, max(3, v.max() * 1.1))
for a in ax.ravel()[len(esc):]: a.axis('off')
fig.suptitle('Velocidade da câmera medida quadro a quadro (pontos amarelos) × preset do Editor de Curvas (linha verde) · 1 = velocidade média do movimento', color='#eee', fontsize=13)
plt.tight_layout(); plt.savefig(sys.argv[2], dpi=55, facecolor=fig.get_facecolor()); print('ok', len(esc))
