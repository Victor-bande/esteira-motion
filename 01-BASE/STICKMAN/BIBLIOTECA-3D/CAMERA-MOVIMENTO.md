# CÂMERA E MOVIMENTO
v1 · 06/12/2026 · orquestrador · fonte: REF-S10–S13 (folhas 1 fps, tiras 6 fps, detector de corte do ffmpeg)
> ⚠️ Os números medidos quadro a quadro estão em **`MOVIMENTO.md`** e mandam sobre este arquivo onde houver diferença (ex.: plano médio de 1,5 s aqui → na medição a câmera muda a cada 1,7 s, quase sempre sem corte; dissolve 4–8 quadros).

## 1. Ritmo
| Medida | Valor |
|---|---|
| Planos por vídeo | ~38–44 (contados na folha 1 fps; S10 = 41 em 59,5 s) |
| Duração média do plano | **~1,5 s** (faixa 0,5–3 s) |
| Plano mais longo | 3 s (macro do mecanismo, POV do motorista) |
| Cortes secos | poucos (5–21 por vídeo pelo detector): a maioria das trocas é **dissolve rápido** (~0,2 s) ou movimento contínuo que vira outro plano |
| Câmera parada | nunca: todo plano tem movimento |

## 2. Tipos de plano (e para que servem)
| Plano | Uso | Exemplo |
|---|---|---|
| **Aéreo/drone** alto | escala: "milhas", "exército", "cidade", "cânion" | S10 estrada infinita · S11 exército · S13 pátio |
| **Baixo (contra-plongée)** na altura do joelho | padrão para personagem: deixa o boneco "heroico" e mostra céu | quase todos os planos de personagem |
| Médio de 2 personagens | diálogo, contraste cético × herói | S11 comandante × inventor · S12 chefe × engenheiro |
| **Close de rosto** | reação forte (fúria, medo, hipnose, deboche) | S10 xerife · S13 imperador no trono |
| **Macro do objeto** | explicação do mecanismo | S11 furos/flechas/faísca · S13 pêndulo |
| **POV** (olho do personagem) | "o que ele vê" | S10 dentro do carro, volante e para-brisa |
| Por cima (top-down) | mostrar padrão/quantidade | S11 interior do carrinho · S13 interior do jarro |
| Corte/raio-X | por dentro de algo | S13 solo em camadas |

## 3. Movimentos de câmera
| Movimento | Como | Quando |
|---|---|---|
| **Avanço lento (push-in)** | aproxima 5–15 % no plano | padrão em quase todo plano de personagem |
| Recuo (pull-out) | abre revelando o tamanho | "the whole fort", palácio em ruína |
| **Órbita** | gira em volta do personagem/objeto | chefe ficando roxo, jarro com dragões |
| Travelling lateral | acompanha o veículo/personagem andando | viatura na estrada, exército marchando |
| Voo do drone para frente | sobrevoa em linha reta até o objeto | estrada até a árvore, trilho até o horizonte |
| Subida (crane up) | sobe do personagem para o céu/paisagem | fim de capítulo |
| Tremor (shake) | 0,2–0,5 s | batida, tapa, pouso furioso, explosão |
| Câmera lenta | impacto em ~0,5× | viatura batendo, foguetes saindo |
| Mergulho no mecanismo | entra em close-macro por dentro | flechas no carrinho, pêndulo |

## 4. Transições
| Transição | Duração | Uso |
|---|---|---|
| Dissolve rápido | ~0,2 s | troca de lugar ou tempo ("That night", "The next morning") |
| Corte seco no impacto | 0 s | batida, tapa, explosão |
| Íris/vinheta | ~0,5 s | entrada na explicação ("So how does this keep happening?") |
| Clarão branco/raios | ~0,5 s | momento enorme (árvore cai, foguetes) |
| Morph pelo movimento | contínuo | a câmera passa por um objeto e sai em outra cena |

## 5. Movimento dos personagens
| Ação | Como anima |
|---|---|
| Andar/correr | pernas de palito alternando rápido, corpo balançando; correr = inclinado para frente |
| Pular/sair do carro | arco curto + pouso de pernas abertas (com efeito no chão se for raiva) |
| Falar | só a boca e um gesto de braço; corpo quase parado |
| Trabalhar (furar, pregar, torcer corda) | braço repete o gesto em ciclo |
| Reagir em grupo | todos viram a cabeça juntos; riso = corpos balançando |
| Sentar/deitar | troca de pose seca (sentado na cadeira, deitado sobre o carrinho) |
| Entrar em quadro | vem do fundo para a câmera, ou a câmera avança até ele |
| Veículos e objetos | **física 3D real** (carro capota, árvore cai com peso, foguete faz curva) — contraste com o boneco chapado |

## 6. Para o nosso motor
- Fundo = imagem 3D da cena (gerada) + **push-in/órbita falsa em código** (zoom 1,00→1,12 + leve pan em 1,5 s).
- Boneco = camada 2D do nosso motor por cima, com sombra no chão.
- Transição padrão = dissolve 0,2 s; impacto = corte seco + shake 0,3 s.
- Trocar de imagem a cada ~1,5 s (cerca de 1 imagem por frase curta / 3–5 palavras).
