# PLANOS · a partir do CSV de quadros: separa planos e transições, mede o movimento de câmera de cada plano
# e descobre a curva (easing) que melhor explica o movimento · v1 · 06/12/2026 · orquestrador
# uso: python3 planos.py <prefixo> [<prefixo> ...]  → <prefixo>-planos.csv + <prefixo>-transicoes.csv
import sys, os, numpy as np, pandas as pd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
FPS = 30
from curvas import C, EDITOR
def melhor(p):
    x = np.linspace(0, 1, len(p)); r = {k: float(np.sqrt(np.mean((f(x) - p) ** 2))) for k, f in C.items()}
    k = min(r, key=r.get); return k, r[k], r['linear']
def main(prefixos):
  for pref in prefixos:
      d = pd.read_csv(pref + '-quadros.csv')
      n = len(d); dif = d.dif.values; conf = d.cam_conf.values
      # transições: corte seco (dif alto num quadro só) ou dissolve (vários quadros seguidos com dif médio e câmera sem confiança)
      trans = []; i = 1
      while i < n:
          if dif[i] > .30 and (i + 1 >= n or dif[i + 1] < .15):
              trans.append((i, i, 'corte')); i += 1; continue
          if dif[i] > .13 and conf[i] < .45:
              j = i
              while j + 1 < n and dif[j + 1] > .10 and conf[j + 1] < .5: j += 1
              if j - i + 1 >= 3: trans.append((i, j, 'dissolve' if dif[i:j + 1].max() < .6 else 'corte+mov')); i = j + 1; continue
          i += 1
      import os
      if os.path.exists(pref + '-transicoes.csv'):  # a da transicoes.py (2ª passada, mais precisa) manda
          tr = pd.read_csv(pref + '-transicoes.csv'); trans = list(zip(tr.ini, tr.fim, tr.tipo))
      else:
          tr = pd.DataFrame(trans, columns=['ini', 'fim', 'tipo']); tr['quadros'] = tr.fim - tr.ini + 1; tr['t'] = (tr.ini / FPS).round(2)
          tr.to_csv(pref + '-transicoes.csv', index=False)
      # planos entre transições
      lim = [0] + [x for a, b, _ in trans for x in (a, b + 1)] + [n]
      planos = []
      for a, b in zip(lim[0::2], lim[1::2]):
          if b - a < 8: continue
          s = d.iloc[a:b]; ok = s.cam_conf > .3
          z = np.cumprod(np.where(ok, s.cam_zoom, 1.0)); px = np.cumsum(np.where(ok, s.cam_dx, 0)); py = np.cumsum(np.where(ok, s.cam_dy, 0)); rt = np.cumsum(np.where(ok, s.cam_rot, 0))
          comp = {'zoom': np.log(z), 'pan_x': px, 'pan_y': py, 'rot': rt / 100}
          mag = {k: abs(v[-1]) for k, v in comp.items()}
          dom = max(mag, key=mag.get); v = comp[dom]
          tot = v[-1]; prog = v / tot if abs(tot) > 1e-6 else np.zeros_like(v)
          vel = np.abs(np.diff(np.concatenate([[0], v])))
          pico = int(np.argmax(np.convolve(vel, np.ones(3) / 3, 'same'))) / max(1, len(v) - 1)
          k, erro, erro_lin = melhor(np.clip(prog, -.2, 1.2)) if abs(tot) > 1e-6 else ('parado', 0, 0)
          planos.append(dict(ini=a, fim=b - 1, t_ini=round(a / FPS, 2), dur_s=round((b - a) / FPS, 2), mov=dom,
                             zoom_total=round(float(z[-1]), 3), pan_x_total=round(float(px[-1]), 3), pan_y_total=round(float(py[-1]), 3), rot_total=round(float(rt[-1]), 2),
                             vel_media=round(float(vel.mean()), 5), vel_max=round(float(vel.max()), 5), pico_em=round(pico, 2), curva=k, erro=round(erro, 3), erro_linear=round(erro_lin, 3),
                             mov_proprio=round(float(s.mov_proprio.mean()), 4), L=round(s.L.mean(), 1), a=round(s.a.mean(), 1), b=round(s.b.mean(), 1), sat=round(s.sat.mean(), 3),
                             brilho=round(s.brilho.mean(), 3), contraste=round(s.contraste.mean(), 3), vinheta=round(s.vinheta.mean(), 3), nitidez=round(s.nitidez.median(), 0),
                             dof=round(s.dof_centro_borda.median(), 2), grao=round(s.grao.median(), 2)))
      P = pd.DataFrame(planos); P.to_csv(pref + '-planos.csv', index=False)
      print(f'== {pref}: {len(P)} planos · média {P.dur_s.mean():.2f}s (mediana {P.dur_s.median():.2f}) · transições: ' + ', '.join(f'{t} {c}× ({tr[tr.tipo == t].quadros.median():.0f} q)' for t, c in tr.tipo.value_counts().items()))
      print('   movimento dominante:', P.mov.value_counts().to_dict(), '| curvas:', P.curva.value_counts().to_dict())

if __name__ == '__main__':
    main(sys.argv[1:])
