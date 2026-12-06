# BIBLIOTECA · STICKMAN 3D ("bonequinho chapado em mundo 3D")
v2 · 06/12/2026 (medição quadro a quadro + movimento) · orquestrador · fonte: 4 vídeos de referência que o dono mandou em 06/12 (REF-S10 a S13)

> Estilo de **referência**, não de cópia. Os personagens, nomes e cenários destes vídeos são de outro canal: aqui guardamos a **gramática** (como se constrói), e os nossos personagens são criados do zero (ver `PERSONAGENS.md` › "Como fazer o nosso").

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

## Como vira nosso (proposta · o dono decide)
- O nosso motor atual (`06-FERRAMENTAS/motion-template/stickman/`) já faz o boneco 2D com poses e expressões. O que falta para este estilo é o **cenário 3D**: imagem de fundo por cena (Nano Banana/Flow, com bloco fixo de estilo de `CENARIOS.md`) + o nosso boneco por cima, com câmera em código (zoom/pan lento) e as transições de `CAMERA-MOVIMENTO.md`.
- A estrutura de história (`ROTEIRO-RITMO.md`) encaixa no formato STICKMAN: a "explicação científica do fim" vira o **porquê do problema da persona**, e o produto entra como o meio (lei 6: indicação, não venda).
- ⚠️ Não verificado: se há música de fundo ou só voz + efeitos (a análise aqui foi por imagem e transcrição; ouvir antes de decidir).

## Histórico
- v1 · 06/12/2026 · criada a partir de REF-S10–S13.
