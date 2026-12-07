# BIBLIOTECA · STICKMAN 3D ("bonequinho chapado em mundo 3D")
v4 · 07/12/2026 (+ VISUAL/: pranchas JPG para a IA · regra de capricho de textura) · v3 06/12 (cérebro + biblioteca visual + motor 2D-em-3D) · orquestrador · fonte: 4 vídeos de referência que o dono mandou em 06/12 (REF-S10 a S13)

> Estilo de **referência**, não de cópia. Os personagens, nomes e cenários destes vídeos são de outro canal: aqui guardamos a **gramática** (como se constrói), e os nossos personagens são criados do zero (ver `PERSONAGENS.md` › "Como fazer o nosso").

## Onde está cada coisa
- `CEREBRO.md`: ler antes de criar (1 página).
- `VISUAL/INDICE.md`: pranchas JPG com código, para a IA olhar a peça certa. A IA abre só a prancha que a etapa pede.
- `BIBLIOTECA-VISUAL.html`: a mesma biblioteca para o dono abrir no celular.
- Skill de criação de vídeo: `.claude/skills/stickman-3d/`.

## O estilo em 1 frase
Bonequinho **2D chapado** (cabeça redonda branca, contorno preto grosso, corpo em forma de gota com a roupa, braços e pernas de palito) **dentro de um cenário 3D rico e iluminado**, com câmera que nunca para, uma imagem nova a cada 1–2 s, narração rápida em 3ª pessoa contando uma história real e estranha, e legenda de **1 palavra por vez** no meio da tela.

## As 4 referências
| Código | Apelido | Duração | Tema (a "explicação" do fim) | Mundo |
|---|---|---|---|---|
| REF-S10 | árvore-estrada | 59,5 s | fixação no alvo (o olho puxa o volante) | estrada rural, campo de trigo, cidade pequena EUA |
| REF-S11 | 82-foguetes | 66,9 s | foguete de pólvora em bateria (China antiga) | forte de pedra, pagode, colinas verdes |
| REF-S12 | trilhos-dilatacao | 65,3 s | dilatação térmica (folga nos trilhos) | cânion vermelho, deserto, estação 1888 |
| REF-S13 | jarro-terremoto | 64,9 s | sismógrafo de pêndulo (Zhang Heng) | palácio, jarro de bronze com dragões, noite de lua |

Formato de todas: **9:16**, 30 fps, 60–67 s, ~200–220 palavras por minuto (fala rápida), sem apresentador, sem tela de título.

## Mapa da biblioteca
| Arquivo | O que tem |
|---|---|
| **`CEREBRO.md`** | **1 página para criar: regra fixa 2D-em-3D, tradutor ideia→vídeo, números medidos, fluxo, checklist (skill `stickman-3d`)** |
| **`BIBLIOTECA-VISUAL.html`** | **o catálogo visual com código de cada peça: elenco, expressões, bocas, poses, figurino, efeitos, curvas animadas, receitas, transições, assets, kits, look** |
| `FLOW.md` | onde o Google Flow entra (fundo pintado, textura, placa) e o bloco fixo de prompt |
| `PERSONAGENS.md` | anatomia do boneco, ficha de cada personagem (14), como diferenciar papéis, como fazer o nosso |
| `EXPRESSOES.md` | kit de rosto (olhos, sobrancelhas, boca, extras) e **como as expressões se movem** quadro a quadro |
| `CENARIOS.md` | os 19 ambientes, luz, hora do dia, paleta de cores por vídeo |
| `OBJETOS-EFEITOS.md` | objetos-herói, placas/textos no mundo, efeitos (fumaça, rachadura, vapor, explosão, brilho) |
| **`MOVIMENTO.md`** | **gráficos de movimento medidos quadro a quadro + presets do Editor de Curvas (o ritmo) · máquina: `curvas.json`** |
| `medicoes/` | os números de TODOS os quadros (câmera, cor, luz, textura, legenda), transições, 148 movimentos, gráficos e folhas a 30 fps |
| `CAMERA-MOVIMENTO.md` | tipos de plano, movimentos de câmera, transições, ritmo de corte, movimento dos personagens |
| `ROTEIRO-RITMO.md` | a estrutura da história (gancho → "You see," → escalada → virada → clímax → explicação → soco final), legenda e voz |
| `DECUPAGEM.md` | os 4 vídeos segundo a segundo (cena, personagem, ação, câmera, palavra na tela) |
| `referencias/` | os 4 MP4 (comprimidos), folhas de quadros 1 fps, tiras em câmera lenta (6 fps), transcrições e tempo de cada palavra |

## As 10 regras do estilo (resumo para quem vai produzir)
1. **Personagem chapado, mundo 3D.** O contraste é a assinatura (S10–S12). S13 é a variação "tudo desenhado" (cenário também em toon pintado).
2. **Identidade = chapéu + roupa + pelo facial.** O rosto é sempre o mesmo kit; quem diferencia é o figurino e a cor do corpo.
3. **Uma imagem nova a cada ~1,7 s, quase sempre pela CÂMERA** (não pelo corte): ela se move dentro do mesmo mundo 3D, para na ação e segue. Medido: parada só 5–12% do tempo. Ver `MOVIMENTO.md`.
4. **Mostrar literalmente a palavra dita.** "grating cheese" → sai queijo ralado; "face goes purple" → o rosto enche de roxo; "human umbrella" → ele deitado sobre o carrinho na chuva.
5. **Close-macro no objeto da explicação** (tábua furada, flecha com papel, trilho, pêndulo): a câmera "entra" no mecanismo.
6. **Expressão muda no tempo da fala**: sobrancelha e boca trocam em 0,15–0,3 s; emoção forte ganha efeito (vapor, olho vermelho, suor, chão rachando).
7. **Escala de plano conta a história**: drone/aéreo para "milhas", "exército", "cidade"; close de rosto para reação; POV para "o que ele vê".
8. **Clímax com destruição/espetáculo** (explosão, árvore caindo, trilho torcendo, palácio em ruína) seguido do **porquê** em 15–20 s.
9. **Legenda 1 palavra**, branca, negrito, contorno preto, centralizada a **70% da altura** (medido); acompanha a voz palavra por palavra.
10. **Fecha com uma linha-soco** que volta ao começo ("Even when it's just a stump." · "not a single one misses.").

## Como vira nosso
**Feito em 06/12:** motor `06-FERRAMENTAS/motor-3d/` (mundo 3D de verdade com texturas CC0, boneco 2D chapado, câmera nas curvas medidas, profundidade de campo, legenda a 70%) + vídeo teste em `06-FERRAMENTAS/motor-3d/teste/`. A proposta antiga abaixo (imagem gerada de fundo) ficou como alternativa (ver `FLOW.md`).

### Proposta v1 (histórico)
- O nosso motor atual (`06-FERRAMENTAS/motion-template/stickman/`) já faz o boneco 2D com poses e expressões. O que falta para este estilo é o **cenário 3D**: imagem de fundo por cena (Nano Banana/Flow, com bloco fixo de estilo de `CENARIOS.md`) + o nosso boneco por cima, com câmera em código (zoom/pan lento) e as transições de `CAMERA-MOVIMENTO.md`.
- A estrutura de história (`ROTEIRO-RITMO.md`) encaixa no formato STICKMAN: a "explicação científica do fim" vira o **porquê do problema da persona**, e o produto entra como o meio (lei 6: indicação, não venda).
- ⚠️ Não verificado: se há música de fundo ou só voz + efeitos (a análise aqui foi por imagem e transcrição; ouvir antes de decidir).

## Histórico
- v1 · 06/12/2026 · criada a partir de REF-S10–S13.
- v2 · 06/12/2026 · medição quadro a quadro (MOVIMENTO.md, medicoes/, curvas.json).
- v3 · 06/12/2026 · CEREBRO.md, BIBLIOTECA-VISUAL.html, FLOW.md, motor-3d e vídeo teste.
