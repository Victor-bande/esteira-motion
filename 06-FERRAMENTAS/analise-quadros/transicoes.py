# TRANSIÇÕES · 2ª passada em todos os quadros: acha cortes e dissolves pela mudança de conteúdo de longo alcance
# (quadro i-6 × quadro i+6, em miniatura desfocada), ignorando o "pulo" de compressão a cada 30 quadros (quadro-chave do vídeo).
# uso: python3 transicoes.py <video.mp4> <prefixo>  → <prefixo>-transicoes.csv (substitui a da planos.py) · v1 · 06/12/2026
import sys, numpy as np, cv2, pandas as pd
src, pref = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(src); mini = []
while True:
    ok, f = cap.read()
    if not ok: break
    g = cv2.GaussianBlur(cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2LAB), (36, 64), interpolation=cv2.INTER_AREA), (0, 0), 1.2).astype(np.float32)
    mini.append(g)
M = np.stack(mini); n = len(M)
def dist(a, b):  # diferença média de cor Lab (0–255) entre miniaturas
    return float(np.abs(M[a] - M[b]).mean())
d1 = np.array([0] + [dist(i - 1, i) for i in range(1, n)])
# tira o pulo do quadro-chave (múltiplos de 30): troca pela mediana dos vizinhos
for i in range(30, n - 1, 30): d1[i] = np.median(d1[max(0, i - 3):i + 3][np.arange(min(6, n - max(0, i - 3))) != 3]) if i + 3 < n else d1[i - 1]
K = 6
dl = np.zeros(n)
for i in range(K, n - K): dl[i] = dist(i - K, i + K)
base = pd.Series(dl).rolling(61, center=True, min_periods=10).median().values
pico = []
i = K
while i < n - K:
    if dl[i] > max(14, 2.2 * base[i]) and dl[i] == dl[max(0, i - 8):i + 9].max():
        pico.append(i); i += 10
    else: i += 1
# cortes entre cenas de cor parecida: "degrau" — o quadro i muda de uma vez e o antes/depois ficam estáveis
for i in range(4, n - 4):
    if i % 30 == 0 or any(abs(i - p) < 6 for p in pico): continue
    antes = M[i - 3:i].mean(0); depois = M[i:i + 3].mean(0)
    salto = float(np.abs(depois - antes).mean()); ruido = max(np.median(d1[i - 4:i]), np.median(d1[i + 1:i + 5]), .4)
    if d1[i] > 6 and d1[i] > 4 * ruido and salto > 5: pico.append(i)
pico = sorted(pico)
lin = []
loc = pd.Series(d1).rolling(31, center=True, min_periods=5).median().values
for p in pico:
    lim = max(2.5 * loc[p], 3.0)
    a = p; b = p
    while a - 1 > p - 15 and d1[a] > lim: a -= 1
    while b + 1 < min(n, p + 15) and d1[b + 1] > lim: b += 1
    janela = d1[a:b + 2]; q = int((janela > lim).sum())
    tipo = 'corte' if q <= 1 or janela.max() > 0.7 * janela.sum() else 'dissolve'
    lin.append(dict(ini=a + (1 if tipo == 'dissolve' else 0), fim=b + 1 if tipo == 'dissolve' else int(a + np.argmax(janela)), tipo=tipo,
                    quadros=max(1, q), t=round(p / 30, 2), forca=round(dl[p], 1)))
T = pd.DataFrame(lin)
for c in ['ini', 'fim']: T[c] = T[c].astype(int)
T.loc[T.tipo == 'corte', 'ini'] = T.loc[T.tipo == 'corte', 'fim']
T.to_csv(pref + '-transicoes.csv', index=False)
print(pref, n, 'quadros ·', len(T), 'transições ·', T.tipo.value_counts().to_dict(), '· dissolve mediana', T[T.tipo == 'dissolve'].quadros.median(), 'quadros')
