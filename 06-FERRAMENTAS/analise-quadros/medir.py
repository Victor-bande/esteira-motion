# MEDIR · análise de TODOS os quadros de um vídeo de referência · v1 · 06/12/2026 · orquestrador
# uso: python3 medir.py <video.mp4> <saida_prefixo>
# Gera <prefixo>-quadros.csv (1 linha por quadro) com: câmera (pan x/y, zoom, rotação), troca de quadro (corte/dissolve),
# movimento próprio (personagens/objetos, já descontada a câmera), cor (Lab, saturação, colorido, temperatura),
# luz (brilho, contraste, vinheta), textura (nitidez, nitidez centro/borda = profundidade de campo, granulação, bordas)
# e legenda (posição y, altura do texto).
import sys, csv, math
import numpy as np, cv2

src, out = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(src)
fps = cap.get(cv2.CAP_PROP_FPS) or 30
ok, f0 = cap.read()
H, W = f0.shape[:2]
# máscara para rastrear a câmera: tira a faixa da legenda (centro) — a legenda não acompanha a câmera
mask = np.full((H, W), 255, np.uint8)
mask[int(H * .45):int(H * .75), int(W * .08):int(W * .92)] = 0
def gray(f): return cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
def hist(f):
    hsv = cv2.cvtColor(cv2.resize(f, (W // 4, H // 4)), cv2.COLOR_BGR2HSV)
    h = cv2.calcHist([hsv], [0, 1, 2], None, [16, 8, 8], [0, 180, 0, 256, 0, 256]); return cv2.normalize(h, h).flatten()
def legenda(f):
    # texto branco com contorno preto: pixels quase brancos com preto a até 4 px
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
    branco = ((hsv[..., 2] > 225) & (hsv[..., 1] < 40)).astype(np.uint8)
    preto = (hsv[..., 2] < 50).astype(np.uint8)
    perto = cv2.dilate(preto, np.ones((9, 9), np.uint8))
    m = branco & perto
    m[:, :int(W * .1)] = 0; m[:, int(W * .9):] = 0; m[:int(H * .3)] = 0; m[int(H * .9):] = 0
    rows = m.sum(1)
    if rows.max() < 6: return (np.nan, np.nan, np.nan)
    ys = np.where(rows > max(4, rows.max() * .15))[0]
    # maior bloco contínuo
    grupos = np.split(ys, np.where(np.diff(ys) > 6)[0] + 1); g = max(grupos, key=lambda a: rows[a].sum())
    cols = np.where(m[g[0]:g[-1] + 1].sum(0) > 0)[0]
    return ((g[0] + g[-1]) / 2 / H, (g[-1] - g[0] + 1), (cols[-1] - cols[0] + 1) / W if len(cols) else np.nan)

cols = ['quadro', 't', 'troca', 'dif', 'cam_dx', 'cam_dy', 'cam_zoom', 'cam_rot', 'cam_conf', 'mov_proprio',
        'L', 'a', 'b', 'sat', 'colorido', 'brilho', 'contraste', 'vinheta', 'nitidez', 'dof_centro_borda', 'grao', 'bordas',
        'leg_y', 'leg_alt_px', 'leg_larg']
fw = open(out + '-quadros.csv', 'w', newline=''); wr = csv.writer(fw); wr.writerow(cols)
prev, prevg, prevh, i = f0, gray(f0), hist(f0), 0
small = lambda g: cv2.resize(g, (W // 4, H // 4))
yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32)
def linha(f, g, cam, troca, dif, mov):
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB).astype(np.float32)
    L, A, B = lab[..., 0].mean() * 100 / 255, lab[..., 1].mean() - 128, lab[..., 2].mean() - 128
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV); sat = hsv[..., 1].mean() / 255
    bb, gg, rr = [f[..., k].astype(np.float32) for k in range(3)]
    rg, yb = rr - gg, .5 * (rr + gg) - bb
    colorido = math.sqrt(rg.std() ** 2 + yb.std() ** 2) + .3 * math.sqrt(rg.mean() ** 2 + yb.mean() ** 2)
    brilho, contraste = g.mean() / 255, g.std() / 255
    c = g[H // 3:2 * H // 3, W // 3:2 * W // 3].mean(); cant = np.mean([g[:H // 8, :W // 6].mean(), g[:H // 8, -W // 6:].mean(), g[-H // 8:, :W // 6].mean(), g[-H // 8:, -W // 6:].mean()])
    vinheta = (c - cant) / 255
    lap = cv2.Laplacian(g, cv2.CV_32F); nit = lap.var()
    cen = lap[H // 4:3 * H // 4, W // 4:3 * W // 4].var(); bor = np.concatenate([lap[:H // 6].ravel(), lap[-H // 6:].ravel()]).var()
    hp = g.astype(np.float32) - cv2.GaussianBlur(g, (0, 0), 1.2).astype(np.float32)
    plano = cv2.GaussianBlur(np.abs(lap), (0, 0), 3) < 8
    grao = hp[plano].std() if plano.sum() > 500 else np.nan
    bordas = (cv2.Canny(g, 80, 160) > 0).mean()
    ly, la, ll = legenda(f)
    return [i, round(i / fps, 4), troca, round(dif, 4), *[round(x, 5) for x in cam], round(mov, 4), round(L, 2), round(A, 2), round(B, 2), round(sat, 4),
            round(colorido, 2), round(brilho, 4), round(contraste, 4), round(vinheta, 4), round(nit, 1), round(cen / (bor + 1e-6), 3),
            round(float(grao), 3), round(bordas, 4), round(ly, 4) if ly == ly else '', la if la == la else '', round(ll, 3) if ll == ll else '']
wr.writerow(linha(f0, prevg, (0, 0, 1, 0, 1), 0, 0, 0))
while True:
    ok, f = cap.read()
    if not ok: break
    i += 1; g = gray(f); h = hist(f)
    dif = cv2.compareHist(prevh, h, cv2.HISTCMP_BHATTACHARYYA)
    # câmera: Lucas-Kanade em pontos bons + transformação de semelhança (pan, zoom, rotação)
    p0 = cv2.goodFeaturesToTrack(prevg, 600, .01, 12, mask=mask)
    cam = (0, 0, 1, 0, 0)
    M = None
    if p0 is not None and len(p0) > 20:
        p1, st, _ = cv2.calcOpticalFlowPyrLK(prevg, g, p0, None, winSize=(21, 21), maxLevel=3)
        a, b = p0[st == 1], p1[st == 1]
        if len(a) > 20:
            M, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=2.0)
            if M is not None:
                s = math.hypot(M[0, 0], M[1, 0]); r = math.degrees(math.atan2(M[1, 0], M[0, 0]))
                # translação medida no centro da imagem (não na origem), em fração da largura
                cx, cy = W / 2, H / 2
                tx = (M[0, 0] * cx + M[0, 1] * cy + M[0, 2] - cx) / W; ty = (M[1, 0] * cx + M[1, 1] * cy + M[1, 2] - cy) / W
                cam = (tx, ty, s, r, inl.mean())
    # movimento próprio: fluxo denso menos o campo da câmera
    fl = cv2.calcOpticalFlowFarneback(small(prevg), small(g), None, .5, 3, 15, 3, 5, 1.2, 0)
    if M is not None:
        Ms = M.copy(); Ms[:, 2] /= 4
        ex = Ms[0, 0] * xx + Ms[0, 1] * yy + Ms[0, 2] - xx; ey = Ms[1, 0] * xx + Ms[1, 1] * yy + Ms[1, 2] - yy
        res = np.hypot(fl[..., 0] - ex, fl[..., 1] - ey)
    else: res = np.hypot(fl[..., 0], fl[..., 1])
    mov = float(np.percentile(res, 90)) * 4 / W  # fração da largura por quadro (90º percentil = o que mais se mexe)
    troca = 2 if dif > .45 else (1 if dif > .18 else 0)
    wr.writerow(linha(f, g, cam, troca, dif, mov))
    prev, prevg, prevh = f, g, h
fw.close(); print(out, i + 1, 'quadros', W, 'x', H, fps, 'fps')
