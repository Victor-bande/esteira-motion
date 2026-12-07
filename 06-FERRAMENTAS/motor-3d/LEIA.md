# motor-3d · boneco 2D chapado em mundo 3D (three.js + Playwright)
v3 · 07/12/2026 · orquestrador (capricho de textura) · regras do estilo: `01-BASE/STICKMAN/BIBLIOTECA-3D/CEREBRO.md`

## Instalar (1 vez por máquina/sessão)
```
cd 06-FERRAMENTAS/motor-3d && npm install && python3 baixar_assets.py      # three.js + assets CC0 (~120 MB, fora do git)
bash ../voz/instalar.sh                                                     # voz neural
```
Playwright e Chromium: os mesmos do `SETUP-WINDOWS.md`.

## Comandos
| Faz | Comando |
|---|---|
| Voz com elenco | `python3 voz_elenco.py falas.tsv <pasta> elenco.json` → `voz.wav` + `tempos.json` |
| Quadros de conferência | `node render.js <pasta> <pasta>/q --quadros 0.5,3,6.2` |
| Vídeo final | `node render.js <pasta> <pasta>/final.mp4 4` (4 = navegadores em paralelo; 60 s ≈ 20 min na nuvem) |
| Biblioteca visual | `node gera_catalogo.js` → `01-BASE/STICKMAN/BIBLIOTECA-3D/BIBLIOTECA-VISUAL.html` (dono) · `node gera_pranchas.js` → `BIBLIOTECA-3D/VISUAL/*.jpg` (pranchas para a IA) |

## Arquivos
| Arquivo | O que é |
|---|---|
| `motor.html` | a página que renderiza (1080×1920) + legenda |
| `motor/nucleo.js` | render, profundidade de campo, cor (ACES + saturação + vinheta + grão), câmera por chaves, transições, legenda |
| `motor/curvas.js` | as curvas do Editor de Curvas (lê `BIBLIOTECA-3D/curvas.json`) + `anima()` |
| `motor/boneco.js` | o boneco 2D: EXPR (14), POSES (11), ROUPAS, CHAPEUS, CABELOS, BIGODES, PROPS, boca falando |
| `motor/elenco.js` | o elenco fixo (Tonho, Juca, Lia, Malu, Zé, Peão, figurante) |
| `motor/chapado.js` | a "folha de papel" 2D no mundo 3D (vira para a câmera, sombra no chão, branco puro) |
| `motor/fx.js` | efeitos 2D em dois: abelha, inseto, brilho, coração, névoa (veneno), cocô, anel (onda na água, `deitado: true`) + `voo()` |
| `motor/bando.js` | `Bando`: 200+ bichos 2D de uma vez (marreco: anda, bica, mergulha, nada, alerta com "!", corre, feliz), quadros compartilhados, vira pelo movimento ou `olha`/`rumo` · `Enxame`: nuvem de insetos (milhares de pontos, `vivos` some com eles) |
| `motor/mundo.js` | céu (foto + HDR + sol), chão com relevo, grama viva com vento, modelos CC0, árvores de longe |
| `motor/kits/fazenda.js` | girassol, canteiro, couve, abóbora, cerca (kit de tema: criar `futebol.js` etc. no mesmo molde) |
| `motor/kits/arroz.js` | arrozal alagado: `agua` (reflete o céu, 2 marolas cruzadas, barro turvo, lentilha-d'água fosca), `arrozal` (cresce, doura, é comido do centro para fora), `taipa`, `retalho` (estrada), `placa` (texto pintado, pula do chão), `saco` |
| `assets.json` + `baixar_assets.py` | lista e download dos assets CC0 (Poly Haven) |
| `voz_elenco.py` | narrador + personagens com vozes diferentes, tempo real de cada palavra |
| `teste/` | o vídeo teste (cena modelo, 10 s) |
| `exemplos/marrecos/` | vídeo exemplo completo (60 s, 35 planos, 8 blocos): "Os 200 marrecos do Seu Tonho" — o molde para vídeo inteiro |

## A cena (`cena.js`) em 4 blocos
```js
export default async function (M) {
  await M.mundo.ceu(M, 'kloofendal_48d_partly_cloudy_puresky', { solAz: 35 });   // 1. mundo
  const tonho = new M.Boneco(M, M.ELENCO.tonho, [0, 0, 5]);                      // 2. elenco
  tonho.em(M.reacao('riu'), { pose: 'riso', expr: 'riso', acao: 'riso' });       // 3. ações nas palavras
  return { duracao: 10, falas: { viz: 'juca' }, planos: [                        // 4. planos nas curvas
    { ini: 0, fov: 46, foco: 'alvo', abertura: 15, chaves: [ { t: 0, pos: [..], alvo: [..] }, { t: 1.4, pos: [..], alvo: [..], curva: 'ease_out' } ] },
    { ini: 3.0, trans: 'dissolve', foco: 'juca', tremor: [{ t: 4.2, dur: 0.3, amp: 0.05 }], chaves: [...] } ] };
}
```
Plano: `fov` (graus, vertical) · `foco` (`'alvo'`, nome do boneco ou metros) · `abertura` (px de desfoque no infinito: 14 normal, 20+ macro) · `trans` (`corte` · `dissolve` · `branco`) · `deriva` (padrão 0,05 = push de 5%/s depois da última chave; `false` desliga) · `sombra` (centro da sombra do sol) · `look` (`expo`, `sat`, `contraste`, `vinheta`, `preto` (levanta a sombra; padrão 0,06, noite 0,09), `balanco`, `tinta`, `ceu`, `sol`, `amb`; cada um fixo ou animado `[t0, t1, de, para]` — ex.: o céu escurecendo na virada). Chave: `t`, `pos`, `alvo`, `curva`, `fov`, `rol`, `orbita: true`.
Boneco: `acao` = `riso` · `pulinho` · `nega` (balança a cabeça) · `treme`; `incl` inclina o corpo; PROPS `muda`, `veneno`, `saco`.

## Textura (capricho medido contra S10–S13, 07/12)
`chao()`: textura lida 2× (escala e giro diferentes) misturada por ruído + manchas de campo; de longe vira cor média e perde o relevo do mapa (sem listras). `arvoresLonge({ n, raio, folhas = 64, pos })`: miolo escuro + cartões de folha recortada com luz de copa e vento (`pos: [[x, z]…]` põe árvore no lugar exato). Sombra: `preto` no look.

## Desempenho medido (nuvem, sem placa de vídeo)
~3–6 s por quadro (9–13 milhões de triângulos, sombras, desfoque) → 10 s de vídeo ≈ 30 min com 1 página; 1 navegador por trabalhador (cada um com seu processo de GPU): 4 em paralelo ≈ 0,7 s/quadro → 60 s ≈ 20 min. Árvores grandes sem sombra; grama ~150 mil lâminas. No PC com placa de vídeo: trocar `--use-angle=swiftshader` por nada no `render.js`.
