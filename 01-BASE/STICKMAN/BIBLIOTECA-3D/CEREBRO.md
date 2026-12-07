# CÉREBRO · estilo 2D-em-3D (ler SÓ isto antes de criar; o resto é consulta pontual)
v2 · 07/12/2026 · orquestrador (v1 06/12) · fonte: BIBLIOTECA-3D (medição quadro a quadro de REF-S10–S13) + motor `06-FERRAMENTAS/motor-3d/` · visual: `VISUAL/INDICE.md` (pranchas para a IA) e `BIBLIOTECA-VISUAL.html` (dono) · skill: `stickman-3d`

## 1. Regra fixa (do dono, 06/12)
**Sempre personagem 2D chapado dentro de cenário 3D**, com movimento profissional na pegada dos virais. Qualquer ideia (futebol, horta, saúde, cozinha…) sai NESTE estilo. Nada se cria do zero: monta-se com as peças da biblioteca (elenco, expressões, poses, kits, curvas, receitas).

## 2. Tradutor: ideia → vídeo (7 perguntas, 1 linha cada)
| # | Pergunta | De onde vem a resposta |
|---|---|---|
| 1 | Qual é o **gancho estranho**? (alguém faz algo sem sentido, com número exato) | `ROTEIRO-RITMO.md` §1–2 |
| 2 | Qual é o **mundo**? (céu + chão + kit do tema + 3–6 assets CC0) | `assets.json` · `motor/kits/` (kit novo só se o tema pedir) |
| 3 | Quem é o **herói**, o **cético** e (se houver) a **especialista**? | `motor/elenco.js` (Tonho, Juca, Lia, Malu, Zé, Peão, figurante) |
| 4 | Qual é o **objeto-herói** que a explicação mostra por dentro? | vira a cena de macro (push lento, fundo bem desfocado) |
| 5 | Que **palavra vira imagem** em cada frase? (mostrar literalmente o que é dito) | 1 imagem nova a cada ~1,7 s |
| 6 | Que **receita de câmera** cada batida pede? | `VISUAL/09-receitas-camera.jpg` · `MOVIMENTO.md` §5 |
| 7 | Onde entra o **produto** (C01: o meio, indicação breve, lei 6) | fotos reais em plano/placa no mundo 3D, nunca redesenhar |
Exemplos: **futebol** → campo + trave + bola (kit futebol a criar), Zé herói, Juca técnico cético · **agricultura** → kit fazenda pronto, Tonho + Juca · **saúde (C01)** → casa/consultório, Malu (persona) + Lia (explica), objeto-herói = o corpo por dentro.

## 3. Números que não se negociam (medidos)
- Câmera: **um movimento a cada 1,7 s**, duração mediana 0,9 s; parada só 5–12% do tempo; 32% dos planos já entram em movimento. Curvas mais usadas: ease_out, linear, ease_in, arranque_tardio, estalo, easy_ease, freio_longo.
- Push-in mediano **+22%**, recuo **−17%**, pan **14% da largura**. Deriva automática de 5%/s depois da última chave (o plano nunca morre).
- Corte seco **no início de uma palavra**; dissolve **6 quadros**; branco **8 quadros**.
- Expressão troca **seca, 2–4 quadros depois da palavra** (`M.reacao('palavra')`); boca falando troca a cada **3–4 quadros**; riso pula em ciclo de **5 quadros**; efeitos **em dois**.
- Look: saturação alta, vinheta 8–15%, grão quase zero, **fundo desfocado de verdade**, boneco branco puro com sombra no chão, **sombra arejada** (5º percentil do brilho 0,10–0,16; `preto` 0,06).
- Legenda: **1 palavra**, branca, contorno preto, **70,3% da altura**, Montserrat 800 76 px, troca no início de cada palavra.
- Voz: **200–222 palavras/min**; personagem que fala tem voz própria (`voz_elenco.py`).

## 4. Fluxo (cada vídeo = 1 pasta com falas.tsv + elenco.json + cena.js)
1. Roteiro nos 8 blocos → `falas.tsv` (quem⟶frase) + `elenco.json` (voz de cada um).
2. Voz: `python3 06-FERRAMENTAS/motor-3d/voz_elenco.py falas.tsv <pasta> elenco.json` → `voz.wav` + `tempos.json` (tempo real de cada palavra).
3. Cena: copiar `06-FERRAMENTAS/motor-3d/exemplos/marrecos/cena.js` (vídeo inteiro, 8 blocos; o `teste/cena.js` é o curto) e trocar só mundo, elenco, ações (nas palavras) e planos (nas curvas). Bicho em quantidade = `Bando`; nuvem de bichos = `Enxame`; virada sombria = `look` animado (`ceu`, `sol`, `amb`).
4. Conferir quadros: `node render.js <pasta> <pasta>/q --quadros 1,3.5,6…` (um por plano) → olhar a folha contra a checklist §5.
5. Render: `node render.js <pasta> <pasta>/final.mp4 4` (4 navegadores; ≈ 20 min para 60 s na nuvem; no PC com placa é bem mais rápido).
6. Medir: `06-FERRAMENTAS/analise-quadros/medir.py` no MP4 e comparar com `medicoes/` (movimentos/min, saturação, vinheta, desfoque).
7. Entregar: versão `-drive.mp4` no Drive (regra do CLAUDE.md).

## 5. Checklist de fidelidade (antes do render final)
- [ ] Boneco chapado, branco puro, contorno preto, sombra no chão; mundo 3D com textura real e luz de sol.
- [ ] Toda frase tem uma imagem que mostra a palavra dita; nenhum plano parado > 1,7 s sem movimento novo.
- [ ] Cada plano entra andando (ease_out) e cada revelação recua com freio_longo; impacto = para + estalo.
- [ ] Expressão e boca no tempo da fala; o cético tem a fala curta e engraçada com snap zoom.
- [ ] Profundidade de campo: personagem nítido, fundo suave; vinheta leve; legenda a 70%.
- [ ] Clímax com espetáculo + explicação simples + soco final que volta ao gancho.

## 5b. Regra de capricho (textura, revisão de 07/12 contra S10–S13)
- **Sombra arejada:** nada de preto chapado; tempestade/noite = azulada e clara (`preto` 0,09).
- **Chão sem repetição:** textura real 2× + ruído; de longe vira cor média com manchas de campo (sem listras de gramado).
- **Árvore com folha:** miolo escuro + cartões de folha recortada; nunca bola lisa.
- **Água viva:** marola cruzada, barro turvo, lentilha-d'água fosca; nunca espelho de plástico.
- Comparar a folha de conferência com `VISUAL/20-textura-fidelidade.jpg` antes do render final.

## 6. Economia de tokens
Ler este arquivo + o `cena.js` de exemplo. Para ver uma peça, abrir só a prancha certa de `VISUAL/` (o `INDICE.md` diz qual); `MOVIMENTO.md` só quando precisar de uma curva. Não reabrir referências nem refazer medição. Correção do dono → `00-SISTEMA/CORRECOES.md`.
