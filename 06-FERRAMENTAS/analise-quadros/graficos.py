# GRÁFICOS · linha do tempo de todos os quadros (câmera, movimento, cor, luz, textura, transições) + "código de barras" de cor
# uso: python3 graficos.py <video.mp4> <prefixo> <titulo>  → <prefixo>-linha-do-tempo.png · v1 · 06/12/2026
import sys, numpy as np, pandas as pd, cv2, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
src, pref, tit = sys.argv[1:4]
d = pd.read_csv(pref + '-quadros.csv'); tr = pd.read_csv(pref + '-transicoes.csv'); P = pd.read_csv(pref + '-planos.csv')
t = d.t.values
# código de barras: cor média de cada quadro (coluna), lida do vídeo
cap = cv2.VideoCapture(src); cols = []
while True:
    ok, f = cap.read()
    if not ok: break
    cols.append(cv2.resize(f, (1, 48), interpolation=cv2.INTER_AREA)[:, 0, ::-1])
bar = np.stack(cols, 1)
ok = d.cam_conf > .3
zoom = np.where(ok, (d.cam_zoom - 1) * 100, np.nan); px = np.where(ok, d.cam_dx * 100, np.nan); py = np.where(ok, d.cam_dy * 100, np.nan)
sm = lambda x: pd.Series(x).rolling(3, center=True, min_periods=1).mean().values
fig, ax = plt.subplots(7, 1, figsize=(22, 17), sharex=True, gridspec_kw={'height_ratios': [1.1, 1.6, 1.6, 1.2, 1.2, 1.2, 1.0]})
fig.patch.set_facecolor('#141416')
for a in ax:
    a.set_facecolor('#1d1d20'); a.tick_params(colors='#bbb'); [s.set_color('#444') for s in a.spines.values()]; a.grid(color='#2c2c30', lw=.6)
    for _, r in tr.iterrows():
        a.axvspan(r.ini / 30, (r.fim + 1) / 30, color='#ff6b6b' if r.tipo == 'corte' else '#4dabf7', alpha=.35 if r.tipo == 'corte' else .25, lw=0)
ax[0].imshow(bar, aspect='auto', extent=[0, len(cols) / 30, 0, 1]); ax[0].set_yticks([]); ax[0].set_title(f'{tit} · cor média de cada quadro (código de barras) · vermelho = corte seco, azul = dissolve', color='#eee', loc='left')
ax[1].plot(t, sm(zoom), color='#ffd24a', lw=1.1); ax[1].axhline(0, color='#666', lw=.8); ax[1].set_ylabel('zoom %/quadro\n(+ aproxima)', color='#ccc')
ax[2].plot(t, sm(px), color='#8bd450', lw=1.1, label='pan x'); ax[2].plot(t, sm(py), color='#3a9bff', lw=1.1, label='pan y'); ax[2].axhline(0, color='#666', lw=.8)
ax[2].set_ylabel('pan % largura/quadro', color='#ccc'); ax[2].legend(loc='upper right', facecolor='#222', labelcolor='#ddd')
ax[3].plot(t, sm(d.mov_proprio * 100), color='#ff8fab', lw=1); ax[3].set_ylabel('movimento próprio\n(personagem/objeto)', color='#ccc')
ax[4].plot(t, d.brilho, color='#eee', lw=1, label='brilho'); ax[4].plot(t, d.sat, color='#f783ac', lw=1, label='saturação'); ax[4].plot(t, d.contraste, color='#74c0fc', lw=1, label='contraste')
ax[4].legend(loc='upper right', facecolor='#222', labelcolor='#ddd'); ax[4].set_ylabel('luz e cor', color='#ccc')
ax[5].plot(t, sm(d.b), color='#ffa94d', lw=1, label='b (amarelo +/azul −)'); ax[5].plot(t, sm(d.a), color='#ff6b6b', lw=1, label='a (vermelho +/verde −)')
ax[5].axhline(0, color='#666', lw=.8); ax[5].legend(loc='upper right', facecolor='#222', labelcolor='#ddd'); ax[5].set_ylabel('temperatura', color='#ccc')
ax[6].plot(t, np.log10(d.nitidez + 1), color='#b197fc', lw=1, label='nitidez (log)'); ax[6].plot(t, np.clip(d.dof_centro_borda, 0, 30) / 10, color='#63e6be', lw=1, label='centro/borda ÷10 (fundo desfocado)')
ax[6].legend(loc='upper right', facecolor='#222', labelcolor='#ddd'); ax[6].set_ylabel('textura', color='#ccc'); ax[6].set_xlabel('segundos', color='#ccc')
ax[6].set_xticks(np.arange(0, t[-1] + 1, 2))
plt.tight_layout(); plt.savefig(pref + '-linha-do-tempo.png', dpi=60, facecolor=fig.get_facecolor()); print('ok', pref)
