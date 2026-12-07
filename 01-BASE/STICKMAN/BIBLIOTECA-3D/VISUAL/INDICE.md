# VISUAL · biblioteca de imagens para a IA (estilo 2D-em-3D)
v1 · 07/12/2026 · orquestrador · gerada por `06-FERRAMENTAS/motor-3d/gera_pranchas.js` a partir do catálogo (o mesmo do `BIBLIOTECA-VISUAL.html`, que é a versão do dono no celular)

**Para que serve:** antes de escrever uma cena, a IA **olha** a peça em vez de adivinhar. Cada prancha mostra a imagem **com o código escrito embaixo** (o nome que vai no `cena.js`). Abrir **só a prancha que a etapa pede**: cada uma custa cerca de 1,5 mil tokens.

## Qual prancha abrir em cada etapa
| Etapa | Prancha | Mostra (com o código) |
|---|---|---|
| Escolher quem atua | `01-elenco.jpg` | Tonho, Juca, Lia, Malu, Zé, Peão, figurante: rosto, roupa, cor, papel (herói, cético, especialista) |
| Marcar reação na fala | `02-expressoes.jpg` | 14 expressões (`calmo`, `confiante`, `feliz`, `orgulho`, `riso`, `deboche`, `surpreso`, `chocado`, `bravo`, `furioso`, `preocupado`, `triste`, `serio`, `dormindo`) e quando usar |
| Fala com boca | `03-boca.jpg` | ciclo da boca falando (troca a cada 3–4 quadros) |
| Marcar ação/pose | `04-poses.jpg` | poses (`parado`, `cintura`, `aponta`, `aponta_e`, `comemora`, `planta`, `segura`, `riso`, `encostado`, `ombros`, `bracos_cruzados`) e ações (`nega`, `pulinho`, `riso`, `treme`) |
| Vestir personagem novo | `05-figurino.jpg` | chapéus, bonés, macacão, cabelo: as peças que dão identidade |
| Efeito 2D (impacto, brilho, cocô, névoa…) | `06-efeitos.jpg` | todos os efeitos do `fx.js` e se animam "em dois" |
| Bicho em quantidade | `07-bando.jpg` | quadros do marreco (`anda1/2`, `bica`, `alerta`, `nada1/2`, `corre1/2`, `feliz`, `mergulha`) |
| Câmera (curva) | `08-curvas.jpg` | as curvas do dono × medidas nos virais (`ease_out`, `estalo`, `freio_longo`…) |
| Câmera (plano) | `09-receitas-camera.jpg` | batida da história → receita de plano (grua que freia, push com estalo, órbita, macro) |
| Corte entre planos | `10-transicoes.jpg` | corte seco, dissolve 6 quadros, branco 8 quadros |
| Montar o mundo | `11-mundo-assets.jpg` | céus, texturas e modelos CC0 baixados (nome do asset = código) |
| Kit do tema | `12-kits-1.jpg` · `12-kits-2.jpg` | kits prontos (mundo, fazenda, arroz, bando/enxame) + quadros de cenas reais feitas com eles |
| Conferir cor/luz/textura | `13-look.jpg` | números do look (brilho, saturação, vinheta, sombra arejada, chão, árvore, água) |
| **Conferir fidelidade** | `20-textura-fidelidade.jpg` | em cima as referências, embaixo o nosso: o padrão de capricho a bater |

## Referências (os virais medidos, só para comparar; personagens deles NÃO se copiam)
- `../referencias/folhas/REF-S1x-…-folha-a.jpg` e `-folha-b.jpg`: 1 quadro por segundo de cada viral (S10 árvore na estrada, S11 82 foguetes, S12 trilhos, S13 jarro do terremoto).
- `../referencias/camera-lenta/`: os momentos-chave a 30 fps (estalo, freio, troca de expressão).
- `../medicoes/placa-curvas-medidas.png`: as curvas medidas em gráfico.

## Regra de capricho (revisão de 07/12, medida contra S10–S13)
1. **Sombra arejada:** 5º percentil do brilho entre 0,10 e 0,16. Nada de preto chapado, nem na tempestade (que fica azulada).
2. **Chão sem repetição:** textura real lida 2 vezes e misturada por ruído; de longe vira cor média com manchas de campo, nunca listras.
3. **Árvore com folha:** copa com miolo escuro e cartões de folhas de borda recortada, nunca bola de massinha.
4. **Água viva:** 2 marolas cruzadas, barro turvo e lentilha-d'água fosca. Nunca espelho de plástico.
5. **Boneco:** chapado, branco puro, contorno preto, sombra no chão. O 3D tem textura de foto e luz de sol.
Peça nova (kit, bicho, objeto) segue as 5 regras e entra no catálogo. Depois rodar `node gera_catalogo.js` (HTML do dono) e `node gera_pranchas.js` (estas pranchas).
