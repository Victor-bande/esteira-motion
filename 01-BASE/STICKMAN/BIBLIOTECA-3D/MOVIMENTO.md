# MOVIMENTO · gráficos de movimento que dão o ritmo (medidos quadro a quadro)
v1 · 06/12/2026 · orquestrador · fonte: 7.688 quadros de REF-S10–S13 medidos um por um (`medicoes/`) + Editor de Curvas do dono (claude.ai/artifact/71eyYZRm2dgV9XeaUXj7Ms) · máquina: `curvas.json`

## 1. Como foi medido (todos os quadros, 30 por segundo)
| Medida | Como | Arquivo |
|---|---|---|
| Câmera (pan x/y, zoom, giro) | 600 pontos rastreados de um quadro para o outro, sem contar a faixa da legenda | `medicoes/REF-Sxx-quadros.csv` (1 linha por quadro) |
| Movimento próprio (personagem/objeto) | fluxo de movimento de cada pixel menos o que a câmera explica | idem, coluna `mov_proprio` |
| Cor, luz, textura | Lab, saturação, colorido, brilho, contraste, vinheta, nitidez, centro×borda (desfoque do fundo), grão | idem |
| Legenda | pixels brancos com contorno preto: altura, largura, posição | idem, `leg_*` |
| Cortes e transições | mudança de conteúdo de longo alcance + "degrau" de cor; tira o pulo de compressão a cada 30 quadros | `REF-Sxx-transicoes.csv` |
| Movimentos de câmera | cada "morro" do gráfico de velocidade: duração, pico, curva | `REF-Sxx-movimentos.csv` · `todos-movimentos.csv` |
| Visão de olho | 12 trechos com **todos os quadros** (2,4 s cada) | `medicoes/folhas-30fps/` |
| Gráficos | linha do tempo de cada vídeo · velocidade medida × preset | `REF-Sxx-linha-do-tempo.png` · `placa-curvas-medidas.png` |

Scripts (refazem tudo em qualquer viral novo): `06-FERRAMENTAS/analise-quadros/` (medir → transicoes → planos → movimentos → graficos → placa-curvas).

## 2. A descoberta principal
**A imagem muda a cada ~1,7 s, mas quase nunca por corte: é a CÂMERA que se mexe dentro do mesmo mundo 3D.** Em S10, entre 9,5 s e 11,4 s não há corte nenhum: a câmera sai do close da placa (recuo com freio longo, 0,7 s), revela a árvore inteira, **para** (0,8 s) para o carro bater, e **avança** de novo até a placa virar de 7 para 0. Um plano contínuo vale por 3 "imagens".
- Câmera **parada** só 5–12% do tempo · **deriva lenta** 17–30% (push-in de ~5%/s) · **em movimento** 52–61%.
- 35 movimentos por minuto → **um movimento a cada 1,7 s**; duração mediana **0,9 s** (metade entre 0,4 e 1,4 s).
- **32% dos movimentos já entram em velocidade** (o corte cai no meio do movimento) e **24% saem em velocidade** (corta antes de frear). Isso é o que dá a sensação de "não para nunca".

## 3. A biblioteca de curvas (presets do Editor de Curvas → uso medido)
A velocidade real da câmera nos virais segue estas curvas (ver `placa-curvas-medidas.png`: pontos = velocidade medida em cada quadro; linha = preset).

| Preset | cubic-bezier | Quantas vezes explicou um movimento medido | Use para | Duração típica |
|---|---|---|---|---|
| **Ease Out** | 0, 0, .58, 1 | **23** (o mais comum) | entrar no plano já andando e assentar no assunto | 0,5–1,2 s |
| **Linear** | 0, 0, 1, 1 | 22 | deriva constante: push lento em plano "parado", POV de estrada | o plano inteiro |
| **Ease In** | .42, 0, 1, 1 | 18 | acelerar para dentro do corte (sai em velocidade) | 0,6–2 s |
| **Arranque tardio** | 1, 0, .75, 1 | 12 | crash zoom que entra na boca/olho e vira transição | 0,4–0,8 s |
| **Estalo** | .16, 1, .3, 1 | 10 | snap zoom no impacto (a câmera "leva o susto") | 0,3–1 s |
| **Easy Ease** | ⅓, 0, ⅔, 1 | 10 | órbita, grua, travelling completo (sino simétrico) | 1–2,4 s |
| **Freio longo** | .35, 0, 0, 1 | 8 | **chicotada** (whip pan) que chega no próximo assunto e assenta; recuo de revelação | 0,7–1,9 s |
| Pico suave | .695, 0, .29, 1 | 3 | troca de enquadramento entre dois personagens | 1–2 s |
| Geo All Day | .37, 0, .33, .98 | 2 | pan médio, pico em ⅓ | ~1 s |
| Suave | .4, 0, .2, 1 | 1 | push de apresentação | ~1 s |
| Pico | .825, 0, .15, 1 | — | ida-e-volta forte (usar com moderação) | — |
| Passa e volta | .34, 1.56, .64, 1 | — | **objeto** que pula e volta (placa, pote, ícone); não em câmera | 0,3–0,5 s |

Curvas de várias chaves (para planos de 5–7 s): **Freia e deriva** (chega rápido e continua deslizando: o plano nunca morre) · **Segura no meio** (vai, para 1 s na reação, continua) · **Avança e respira** · **Dois/Três picos** (uma batida por item de lista).

## 4. Tamanho dos movimentos (medido)
| Movimento | Quantos (de 148) | Tamanho mediano | Duração mediana | Curvas mais comuns |
|---|---|---|---|---|
| Aproxima (push-in) | 61 | **+22% de zoom** | 1,07 s | linear · ease out · ease in |
| Afasta (pull-out) | 33 | **−17%** | 0,70 s | ease out · freio longo · arranque tardio |
| Pan esquerda/direita | 30 | **14% da largura** | 0,9–1,0 s | ease out · arranque tardio · linear |
| Sobe/desce (tilt/grua) | 24 | — | 0,8–1,1 s | ease in · ease out |
| Velocidade de pico | — | **2,1% da largura por quadro** | — | — |
Casos-limite medidos: crash zoom de **+379%** em 2 s (S10 32,7 s, árvore caindo vista de baixo) · whip pan de **54% da largura** em 1,6 s com freio longo (S10 29,6 s).

## 5. Quando usar cada um (regra de ritmo, tirada dos virais)
| Batida da história | Movimento | Curva | Exemplo medido |
|---|---|---|---|
| Começo de plano (sempre) | já entra andando e assenta | ease out | S12 0,0 s, S10 28,7 s |
| Plano de fala/reação | push lento constante (+5%/s) | linear | S10 47,7 s |
| Revelação ("só tinha essa árvore") | recuo que freia devagar | freio longo | S10 9,5 s |
| Ação/impacto (batida, tapa, pouso) | câmera **para** (0,4–0,8 s) e a ação acontece; depois estalo ou shake | hold → estalo | S10 10,2 s |
| Troca de assunto no mesmo lugar | chicotada lateral | freio longo | S10 29,6 s, S13 5,3 s |
| Pergunta/virada ("como isso acontece?") | crash zoom na boca/olho → abre a próxima cena dentro dela | arranque tardio | S10 43,0 s |
| Clímax | órbita ou grua grande + câmera lenta no impacto | easy ease | S12 60,6 s, S11 60 s |
| Explicação (mecanismo) | push lento dentro do objeto (macro) | linear / suave | S11 51 s, S13 49 s |
| Fim | recuo + subida, ou corte seco no soco final | freio longo | S10 58,5 s |

## 6. Transições (contadas quadro a quadro)
| Transição | Duração | Como é | Onde |
|---|---|---|---|
| **Corte seco** | 1 quadro | quase sempre **no início de uma palavra** e com a câmera já em movimento no plano novo | S10 (21 cortes) |
| **Dissolve** | **4–8 quadros (mediana 6 = 0,2 s)** | mistura simples, **com a câmera andando nos dois planos** | S11–S13 (25 no total) |
| **Branco/névoa** | ~8 quadros | o plano clareia numa névoa (poeira, fumaça, luz) e a próxima cena surge dela | S13 48,5 s (ruína → dentro do jarro) |
| **Zoom pela boca** | 12 q + 5 q | crash zoom com arranque tardio até a boca aberta ("o") do personagem; o escuro da boca vira janela da próxima cena, que cresce até encher a tela | S10 43,0 s |
| **Chicotada** | 3–4 quadros de borrão | pan muito rápido com borrão de movimento; para no assunto novo com freio longo | S13 5,3 s |

## 7. Movimento de personagem, objeto e efeito (visto quadro a quadro)
| O quê | Como anima (30 fps) | Fonte |
|---|---|---|
| Troca de expressão | **1 quadro** (seca), cai 2–4 quadros **depois** do início da palavra que a pede | S10 883 ("furious" → olho vermelho) |
| Boca falando | troca a cada **3–4 quadros** (8–10 por segundo) entre fechada, "o", "D", dentes | S11 282–353 |
| Sobrancelha | muda junto com a palavra-chave e fica | S11 300 ("asks,") |
| Sair do carro / pular | 8 quadros de deslocamento + 6 de passos até a câmera + pouso de pernas abertas | S10 864–879 |
| Riso | corpo pula para cima e para baixo num ciclo de **~4–6 quadros** e a cabeça inclina; os figurantes riem juntos | S13 180–221 |
| Virar a cabeça | 2–3 quadros | S10 1032–1034 |
| Correr até a câmera | 1,5 s do fundo até o close (escala cresce em ease in) | S13 37 s |
| Efeitos (partículas de raiva, pedras, faíscas) | animados **"em dois"** (troca a cada 2 quadros) enquanto a câmera anda a cada quadro | S10 885–920 |
| Rachadura no chão | nasce no quadro do pouso e cresce por 5 quadros | S10 879–884 |
| Objetos físicos (carro, árvore, foguete) | física 3D real, contínua, com câmera lenta no impacto | S10 309–320, S11 1822–1840 |
| Fundo vivo | grama balançando, limpador de para-brisa (ciclo de 14 quadros), fumaça subindo | sempre |
| Ação no fundo, personagem na frente | personagem de costas em primeiro plano, a coisa grande acontece atrás; a câmera avança passando por ele | S13 46,6 s |

## 8. Luz, cor e textura medidas (média do vídeo)
| Vídeo | Brilho (L) | Saturação | Vinheta (centro − cantos) | Grão | Fundo desfocado (nitidez centro ÷ borda) |
|---|---|---|---|---|---|
| S10 | 46 | 0,28 | **0,14** | 1,08 | **9,2** (fundo bem desfocado) |
| S11 | 47 | 0,40 | 0,10 | 1,24 | 3,6 |
| S12 | 49 | **0,49** | 0,08 | 1,16 | 5,3 |
| S13 | 47 | 0,41 | **0,15** | 1,25 | 6,7 |
Leitura: brilho médio no meio (nada estourado), **saturação alta (0,4–0,5)**, **vinheta sempre** (centro 8–15% mais claro que os cantos), **grão quase zero** (imagem limpa de render) e **profundidade de campo real** (o assunto nítido, o fundo 4–9× mais suave).

## 9. Legenda (medida em todos os quadros)
Centro vertical em **70,3%** da altura (y ≈ 1350 px em 1080 × 1920), igual nos 4 vídeos · altura do texto ≈ 2,8% da tela (fonte ≈ 72–76 px) · largura mediana 27% da tela (1 palavra) · branca com contorno preto fino e sombra leve · troca a cada palavra (≈ 3,5 por segundo).
