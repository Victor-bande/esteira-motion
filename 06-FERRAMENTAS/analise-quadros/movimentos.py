# MOVIMENTOS · separa cada movimento de câmera (um "morro" no gráfico de velocidade) e mede: duração, pico de velocidade,
# onde o pico cai (% do tempo), o tipo (aproxima, afasta, pan, sobe/desce, gira) e o preset do Editor de Curvas que melhor explica a curva.
# uso: python3 movimentos.py <prefixo> [...] → <prefixo>-movimentos.csv + resumo · v1 · 06/12/2026 · orquestrador
import sys, numpy as np, pandas as pd
sys.path.insert(0, __import__('os').path.dirname(__file__))
from curvas import C as CURVAS  # linear + presets do editor
FPS = 30
def melhor(p):
    x = np.linspace(0, 1, len(p)); r = {k: float(np.sqrt(np.mean((f(x) - p) ** 2))) for k, f in CURVAS.items()}
    k = min(r, key=r.get); return k, r[k]
todos = []
for pref in sys.argv[1:]:
    d = pd.read_csv(pref + '-quadros.csv'); tr = pd.read_csv(pref + '-transicoes.csv'); n = len(d)
    bloq = np.zeros(n, bool)
    for _, r in tr.iterrows(): bloq[max(0, r.ini - 1):r.fim + 2] = True
    ok = (d.cam_conf.values > .3) & ~bloq
    comp = {'zoom': np.log(d.cam_zoom.values.clip(.5, 2)) * 100, 'pan_x': d.cam_dx.values * 100, 'pan_y': d.cam_dy.values * 100, 'rot': d.cam_rot.values}
    for k in comp: comp[k] = np.where(ok, comp[k], 0); comp[k] = pd.Series(comp[k]).rolling(3, center=True, min_periods=1).median().values
    v = np.sqrt(comp['zoom'] ** 2 + comp['pan_x'] ** 2 + comp['pan_y'] ** 2 + (comp['rot'] / 2) ** 2)
    vs = pd.Series(v).rolling(5, center=True, min_periods=1).mean().values
    LIM = .25  # abaixo disso a câmera está "parada" (deriva lenta)
    i = 0
    while i < n:
        if vs[i] <= LIM or not ok[i]: i += 1; continue
        a = i
        while a > 0 and vs[a - 1] > vs[a] * .25 and vs[a - 1] > .08 and ok[a - 1]: a -= 1
        b = i
        while b + 1 < n and ok[b + 1] and (vs[b + 1] > LIM or vs[b + 1] > vs[b] * .25 and vs[b + 1] > .08): b += 1
        i = b + 1
        if b - a < 5: continue
        seg = slice(a, b + 1)
        tot = {k: comp[k][seg].sum() for k in comp}
        dom = max(tot, key=lambda k: abs(tot[k]) / (2 if k == 'rot' else 1))
        cum = np.cumsum(comp[dom][seg]); prog = cum / cum[-1] if abs(cum[-1]) > 1e-6 else cum * 0
        vel = np.abs(comp[dom][seg]); pk = int(np.argmax(pd.Series(vel).rolling(3, center=True, min_periods=1).mean().values))
        curva, erro = melhor(np.clip(prog, -.3, 1.3))
        nome = {'zoom': 'aproxima' if tot['zoom'] > 0 else 'afasta', 'pan_x': 'pan p/ direita' if tot['pan_x'] < 0 else 'pan p/ esquerda',
                'pan_y': 'desce' if tot['pan_y'] < 0 else 'sobe', 'rot': 'gira'}[dom]
        todos.append(dict(video=pref.split('/')[-1], ini=a, t=round(a / FPS, 2), dur_q=b - a + 1, dur_s=round((b - a + 1) / FPS, 2), tipo=nome, eixo=dom,
                          total=round(float(tot[dom]), 2), vel_pico=round(float(vel.max()), 2), pico_em=round(pk / max(1, b - a), 2), curva=curva, erro=round(erro, 3),
                          zoom_total_pct=round((np.exp(tot['zoom'] / 100) - 1) * 100, 1), pan_x_pct=round(tot['pan_x'], 1), pan_y_pct=round(tot['pan_y'], 1), rot_graus=round(tot['rot'], 1)))
M = pd.DataFrame(todos)
for v, g in M.groupby('video'):
    g.to_csv([p for p in sys.argv[1:] if p.endswith(v)][0] + '-movimentos.csv', index=False)
bom = M[M.erro < .12]
print(f'{len(M)} movimentos ({len(bom)} com curva bem explicada, erro < 0,12) · duração mediana {M.dur_s.median():.2f}s (p25 {M.dur_s.quantile(.25):.2f} · p75 {M.dur_s.quantile(.75):.2f})')
print('tipos:', M.tipo.value_counts().to_dict())
print('curvas (bem explicadas):', bom.curva.value_counts().to_dict())
print(f'pico em (fração do tempo) mediana {bom.pico_em.median():.2f} · p25 {bom.pico_em.quantile(.25):.2f} · p75 {bom.pico_em.quantile(.75):.2f}')
print(f'começa já no pico (entra cortando no meio do movimento): {(M.pico_em < .1).mean()*100:.0f}% · termina no pico (sai cortando): {(M.pico_em > .9).mean()*100:.0f}%')
print(f"zoom por movimento: aproxima mediana {M[M.tipo == 'aproxima'].zoom_total_pct.median():.1f}% · afasta mediana {M[M.tipo == 'afasta'].zoom_total_pct.median():.1f}%")
print(f"pan por movimento mediana {M[M.eixo.str.startswith('pan')].total.abs().median():.1f}% da largura · velocidade de pico mediana {M.vel_pico.median():.2f} %/quadro")
for t, g in M.groupby('tipo'): print(f'  {t}: {len(g)} · dur mediana {g.dur_s.median():.2f}s · curvas', g[g.erro < .12].curva.value_counts().head(3).to_dict())
print('por vídeo: movimentos/min', (M.groupby('video').size() / (pd.Series({'V11': 59.5, 'V12': 66.9, 'V13': 65.2, 'V14': 64.9}) / 60)).round(1).to_dict())
M.to_csv('todos-movimentos.csv', index=False)
