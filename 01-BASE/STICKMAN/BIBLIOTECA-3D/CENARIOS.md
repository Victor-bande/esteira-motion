# CENÁRIOS · ambientes, luz e cor
v1 · 06/12/2026 · orquestrador · fonte: REF-S10–S13

## 1. O "look" do cenário
| Item | S10–S12 (padrão) | S13 (variação) |
|---|---|---|
| Render | 3D estilizado tipo motor de jogo: grama densa que balança, árvores volumosas, pedra e madeira com textura, **luz volumétrica** (raios de sol), profundidade de campo leve | 3D com textura **pintada à mão** (toon), contorno nos objetos, cores quentes e saturadas, céu ilustrado |
| Céu | azul vivo com **nuvens fofas brancas** grandes; sol estourando em brilho | degradê pintado: pôr do sol laranja-rosa, noite azul com lua cheia |
| Escala | mundo grande e aberto: horizonte longe, estrada/trilho até o infinito | igual, com cidade e montanhas ao fundo |
| Saturação | alta; verde de grama e azul de céu bem fortes | alta, quente |
| Câmera | quase sempre **baixa** (altura do joelho do boneco) ou drone | igual |

## 2. Os 19 ambientes
| # | Ambiente | Vídeo | Elementos | Luz / hora | Cores dominantes |
|---|---|---|---|---|---|
| 1 | Estrada rural reta | S10 | asfalto, faixa amarela dupla, cerca de arame, grama alta, **árvore única** | dia, sol forte | verde-limão, cinza, azul-céu |
| 2 | Campo de trigo aéreo | S10 | faixas de plantação dourada e verde até o horizonte | dia | dourado, verde, azul |
| 3 | Cidade pequena | S10 | prédios de tijolo, "SHERIFF OFFICE" verde, chaminé de fábrica com fumaça | dia | tijolo, verde-escuro |
| 4 | Oficina/garagem | S10 | piso cinza, parede vermelha, macaco hidráulico | luz interna fria | cinza, vermelho |
| 5 | Estrada à noite na chuva (POV) | S10 | painel do carro, volante, para-brisa com chuva, faróis, placa verde | noite tempestuosa, luz de farol | azul-escuro, cinza, laranja da seta |
| 6 | Forte de pedra | S11 | muralha de blocos cinza, arco, **bandeiras azuis com tigre**, carroça de madeira | dia | cinza, azul-royal, verde |
| 7 | Pagode / torre | S11 | telhado curvo preto, colunas vermelhas | dia | vermelho, preto |
| 8 | Colinas e vale | S11 | morros verdes, estrada de terra, exército marchando | dia, nuvens | verde, amarelo do exército |
| 9 | Muralha na chuva à noite | S11 | lanternas acesas, chuva diagonal, telhado | noite, luz quente das lanternas | azul-arroxeado, laranja |
| 10 | Pátio de lajes ao sol | S11 | piso de pedra bege, carrinho, vista do vale | manhã/tarde dourada | bege, dourado, azul |
| 11 | Cânion vermelho | S12 | paredes em **camadas** vermelho/laranja/roxo, trilho com cascalho, poste de telégrafo | dia, luz dura | vermelho, laranja, roxo, azul-céu |
| 12 | Ponte de treliça sobre o abismo | S12 | ferro preto, vão sem fundo (degradê azul-roxo) | dia → pôr do sol | azul, roxo, rosa |
| 13 | Deserto laranja | S12 | areia lisa, mesas ao fundo | dia | laranja |
| 14 | Estação de trem 1888 | S12 | cobertura de vidro e ferro, relógio, tijolo vermelho, piso de madeira, banner | dia, luz difusa | vermelho-tijolo, dourado, xadrez azul |
| 15 | Vagão de luxo | S12 | veludo vermelho, lustres, mesinha | interno quente | vermelho, dourado |
| 16 | Sala do trono | S13 | arcos de pedra, vitral redondo, **trono vermelho capitonê dourado**, tapete azul e vermelho, velas | interno quente | vermelho, dourado, azul-marinho |
| 17 | Pátio do palácio | S13 | exército em blocos, tapete vermelho, muralhas com bandeiras | dia | vermelho, branco, azul |
| 18 | Colina ao pôr do sol / noite de lua | S13 | silhueta de árvore, sol grande, cidade ao longe; à noite lua cheia e caminho em zigue-zague | pôr do sol / noite | laranja-rosa / azul-violeta |
| 19 | Cortes "por dentro" | S13 | interior do jarro (pêndulo dourado, varetas em raio), **corte geológico** com camadas de terra e fissura brilhando | luz de destaque no mecanismo | dourado, cinza / camadas vermelho-azul |

## 3. Paleta por vídeo (para reproduzir o clima)
| Vídeo | Base | Acento | Clima |
|---|---|---|---|
| S10 | verde-limão #8BC34A · azul-céu #6FA8DC · asfalto #4A4A4A | **vermelho neon** da seta #E53935 · verde-xerife #1B7F4C | ensolarado → tempestade (troca no "how does this keep happening?") |
| S11 | cinza-pedra #8A8A8A · verde-grama #4CAF50 · azul-bandeira #1E40AF | vermelho-magenta do herói #C2185B · **amarelo** do inimigo #F5C518 · dourado das faíscas | dia → noite de chuva → manhã dourada → explosão laranja |
| S12 | vermelho-cânion #C0392B · laranja #E67E22 · azul-céu #6C8EBF | **roxo** do vão #6A3D9A · rosa/amarelo do trilho quente | dia quente; final em pôr do sol e explosão |
| S13 | vermelho-trono #A93226 · dourado #D4A017 · azul-marinho #2C3E70 | roxo-escuro do imperador · laranja do pôr do sol | interior quente → noite azul → manhã de ruína → corte geológico |

## 4. Regras de cenário
1. **Um cenário por "capítulo"** da história; a troca de cenário marca a virada (S10: sol → tempestade quando começa a explicação).
2. **A hora do dia carrega a emoção**: dia = normalidade; noite/chuva = tensão; pôr do sol/manhã dourada = desfecho.
3. O cenário **reage** ao enredo: placa troca de 7 para 0, chão racha, prédio vira ruína, trilho fica vermelho de calor.
4. Explicação científica = **corte por dentro** (dentro do jarro, corte do solo, macro do trilho, POV do motorista).
5. Para o nosso: bloco fixo de estilo nos prompts de imagem → "3D stylized game-engine environment, lush grass, volumetric sunlight, big fluffy clouds, saturated colors, low camera angle, vertical 9:16, no characters" (o boneco entra por cima, pelo nosso motor).
