# Os 200 marrecos do Seu Tonho · vídeo exemplo (estilo 2D-em-3D)
v2 · 07/12/2026 · orquestrador (v1 06/12; v2 = re-render com o capricho de textura: sombra arejada, árvore com folha, água viva, chão sem listras) · 59,7 s · 35 planos (1 corte a cada 1,7 s) · voz: narradora Thalita + Juca (Antonio)

História absurda e verdadeira na essência: o arroz com marreco existe (o pato come o mato e os bichos, aduba e mexe a água).

| # | Bloco | Fala | O que se vê | Câmera |
|---|---|---|---|---|
| 1 | Gancho estranho com número | "Seu Tonho soltou duzentos marrecos dentro da própria plantação de arroz. De propósito." | patos explodem dos caixotes · 200 se espalham no arrozal alagado · Tonho debochado | estalo + tremor no "soltou" · grua que freia (freio_longo) · close |
| 2 | Sabe por quê? | "Sabe por quê? A safra do ano inteiro estava ali. Se desse errado, ele perdia a fazenda." | voo baixo sobre o arrozal · Tonho de braços cruzados, preocupa no "fazenda" | travelling suave · push lento com vinheta |
| 3 | O cético | "O vizinho, Juca, quase caiu da cerca de tanto rir: — Vai colher arroz ou pato assado?" | Juca sentado na cerca rindo, quase cai · zomba apontando | estalo com giro no "caiu" · estalo no rosto no "pato" |
| 4 | Escalada | "Juca jogava veneno… Seu Tonho? Nem uma gota. Os marrecos andavam em fila, comiam o mato e faziam cocô em tudo. A cidade inteira vinha ver… placa: — Patolândia!" | névoa verde do veneno · Tonho balança a cabeça · fila de patos na taipa, bicando, cocô · povo rindo · placa PATOLÂNDIA | ease_out em toda entrada · grua no povo · estalo na placa |
| 5 | Virada | "Até que, numa manhã, o céu escureceu. Era uma nuvem de insetos. Ela desceu na plantação do Juca e comeu tudo." | tudo em paz → céu escurece (look animado) · nuvem de 16 mil insetos · arrozal do Juca murcha do centro para fora | tilt para o céu · câmera dentro da nuvem · estalo + tremor no Juca chocado |
| 6 | Clímax | "Depois, virou para a do Tonho. E duzentos marrecos levantaram a cabeça ao mesmo tempo. Em dez minutos, não sobrou um inseto." | nuvem vem · 200 cabeças sobem juntas com "!" · patos atacam pulando, insetos somem, brilhos · sol volta | estalo no "levantaram" · órbita no ataque · grua que freia no Tonho comemorando |
| 7 | Explicação | "Isso tem nome: arroz com marreco. O marreco come o mato e os bichos, o cocô vira adubo, e as patas mexem a água o dia inteiro." | placa ARROZ COM MARRECO · macro: pato come o mato, abocanha o inseto · cocô → touceira cresce · patas fazem ondas | push com estalo na placa · macros com fundo bem desfocado |
| 8 | Soco final | "No fim do ano, Seu Tonho vendeu o arroz mais caro da região. E o Juca? Comprou duzentos marrecos." | flash branco → arrozal dourado · sacos ARROZ DO TONHO, ESGOTADO! · Juca sem graça, solta os patos dele | grua dourada · estalo na placa · recuo enorme mostrando as duas fazendas |

Peças novas que este vídeo criou (já na biblioteca): `motor/bando.js` (Bando + Enxame), `motor/kits/arroz.js`, efeitos inseto · névoa · cocô · anel, ações `nega` e `treme`, props `veneno` e `saco`, look animado (`ceu`, `sol`, `amb`).

Refazer: `python3 ../../voz_elenco.py falas.tsv . elenco.json` (voz) · `node ../../render.js . marrecos.mp4 4` (vídeo, ~20 min na nuvem com 4 navegadores).
