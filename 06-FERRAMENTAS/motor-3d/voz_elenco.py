"""Voz com elenco (narrador + personagens com vozes diferentes) · v1 · 06/12/2026 · motor-3d
uso: python3 voz_elenco.py falas.tsv saida_dir elenco.json
falas.tsv: quem<TAB>frase. elenco.json: {"narr": {"voz": "pt-BR-ThalitaMultilingualNeural", "rate": "+18%", "pitch": "+0Hz"}, ...}
Falas seguidas do mesmo personagem são lidas juntas (entonação natural); cada bloco usa a falar_neural.py e os blocos são
emendados com 0,12 s de respiro. Saída: voz.wav + tempos.json (mesmo formato da falar_neural.py, com 'quem')."""
import json, os, subprocess, sys, tempfile, numpy as np, soundfile as sf
falas_tsv, saida, elenco_json = sys.argv[1:4]; os.makedirs(saida, exist_ok=True)
el = json.load(open(elenco_json)); NEURAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voz', 'falar_neural.py')
falas = [l.rstrip('\n').split('\t', 1) for l in open(falas_tsv, encoding='utf-8') if l.strip()]
blocos = []
for q, f in falas:
    if blocos and blocos[-1][0] == q: blocos[-1][1].append(f)
    else: blocos.append((q, [f]))
audio, tempos, t, SR, RESP = [], [], 0.0, 24000, 0.12
with tempfile.TemporaryDirectory() as d:
    for k, (q, fs) in enumerate(blocos):
        c = el[q]; bd = os.path.join(d, str(k)); os.makedirs(bd)
        open(os.path.join(bd, 'f.tsv'), 'w', encoding='utf-8').write(''.join(f'{q}\t{f}\n' for f in fs))
        subprocess.run([sys.executable, NEURAL, os.path.join(bd, 'f.tsv'), bd, '--voz', c['voz'], '--rate', c.get('rate', '+0%'), '--pitch', c.get('pitch', '+0Hz')], check=True, stdout=subprocess.DEVNULL)
        x, sr = sf.read(os.path.join(bd, 'voz.wav'), dtype='float32'); assert sr == SR
        tj = json.load(open(os.path.join(bd, 'tempos.json')))
        nz = np.nonzero(np.abs(x) > 0.004)[0]; a0 = max(0, nz[0] - int(.03 * SR)); a1 = min(len(x), nz[-1] + int(.06 * SR))
        x = x[a0:a1]; off = t - a0 / SR
        for fr in tj:
            fr['inicio'] = round(fr['inicio'] + off, 3); fr['fim'] = round(fr['fim'] + off, 3)
            for p in fr['palavras']: p['inicio'] = round(p['inicio'] + off, 3)
            tempos.append(fr)
        audio += [x, np.zeros(int(RESP * SR), np.float32)]; t += len(x) / SR + RESP
sf.write(os.path.join(saida, 'voz.wav'), np.concatenate(audio), SR)
json.dump(tempos, open(os.path.join(saida, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)
print(f'voz.wav {t:.2f}s · {len(tempos)} falas · {len(blocos)} blocos')
