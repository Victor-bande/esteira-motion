// catalogo.js · v1 · 06/12/2026 · monta a biblioteca visual com as MESMAS peças do motor (o que se vê aqui é o que sai no vídeo)
import { desenha, EXPR, POSES, ROUPAS, CHAPEUS, CABELOS, CABELOS_TRAS, PROPS } from '../motor/boneco.js';
import { DESENHOS } from '../motor/fx.js';
import { marreco, QUADROS_MARRECO } from '../motor/bando.js';
import { ELENCO } from '../motor/elenco.js';
const $ = id => document.getElementById(id), N = { 'expr': 'Expressões', 'pose': 'Poses', 'elenco': 'Elenco', 'curvas': 'Curvas', 'receitas': 'Receitas', 'mundo': 'Mundo 3D', 'look': 'Look' };
const BASE = { nome: 'base', roupa: 'lisa', cor: '#7FA7D9' };
function cartao(alvo, el, nome, txt) { const c = document.createElement('div'); c.className = 'c'; c.append(el); const n = document.createElement('div'); n.className = 'n'; n.innerHTML = nome; c.append(n);
  if (txt) { const d = document.createElement('div'); d.className = 'd'; d.innerHTML = txt; c.append(d); } $(alvo).append(c); return c; }
function boneco(ficha, estado, recorte = [0, 60, 1024, 1476], larg = 300) {
  const g = document.createElement('canvas'); g.width = 1024; g.height = 1536; desenha(g.getContext('2d'), ficha, { pose: 'parado', expr: 'calmo', olhar: [0, 0], extras: [], ...estado });
  const [x, y, w, h] = recorte, c = document.createElement('canvas'); c.width = larg; c.height = Math.round(larg * h / w); c.getContext('2d').drawImage(g, x, y, w, h, 0, 0, c.width, c.height); return c; }
const ROSTO = [182, 150, 660, 700];
// 1. elenco
for (const [k, f] of Object.entries(ELENCO)) cartao('elenco', boneco(f, { pose: k === 'juca' ? 'cintura' : k === 'ze' ? 'comemora' : k === 'lia' ? 'aponta' : 'parado', expr: k === 'juca' ? 'deboche' : k === 'lia' ? 'confiante' : 'calmo' }), `<code>ELENCO.${k}</code>`, f.papel);
// 2. expressões
const USO_EXPR = { calmo: 'padrão do herói', confiante: 'herói que sabe a resposta (deadpan)', feliz: 'deu certo', orgulho: 'vitória no fim', riso: 'cético zombando (com acao: riso)', deboche: 'cético desdenhando',
  surpreso: '"o quê?!"', chocado: 'queixo caído quando o herói prova', bravo: 'irritado', furioso: 'raiva máxima: olho vermelho, rosto roxo', preocupado: 'medo, aviso', triste: 'perdeu', serio: 'neutro, ouvindo', dormindo: 'tédio, noite' };
for (const k of Object.keys(EXPR)) cartao('expr', boneco(BASE, { expr: k }, ROSTO, 220), `<code>${k}</code>`, USO_EXPR[k] || '');
// 3. bocas da fala
for (const b of ['reta', 'fala_D', 'o', 'fala_e', 'dentes', 'sorriso', 'sorrisao', 'D', 'queixo', 'triste', 'deboche', 'sorriso_leve']) cartao('boca', boneco(BASE, { boca: b }, [330, 470, 364, 330], 180), `<code>${b}</code>`);
// 4. poses
const USO_POSE = { parado: 'padrão', cintura: 'mãos na cintura: orgulho, desafio', aponta: 'aponta para a direita da tela', aponta_e: 'aponta para a esquerda', comemora: 'braços para cima', planta: 'curvado, mão baixa (plantar, pegar do chão)',
  segura: 'segura algo à frente (use prop)', riso: 'mão na barriga + aponta (zombaria)', encostado: 'apoiado na cerca/balcão', ombros: '"sei lá"', bracos_cruzados: 'cético fechado' };
for (const k of Object.keys(POSES)) cartao('pose', boneco(ELENCO.tonho, { pose: k, expr: k === 'riso' ? 'riso' : 'calmo', prop: k === 'segura' || k === 'planta' ? 'muda' : null }), `<code>${k}</code>`, USO_POSE[k] || '');
// 5. figurino
for (const k of Object.keys(ROUPAS)) cartao('fig', boneco({ ...BASE, roupa: k, cor: { lisa: '#7FA7D9' }[k] }, {}, [182, 560, 660, 700], 200), `roupa <code>${k}</code>`);
for (const k of Object.keys(CHAPEUS)) cartao('fig', boneco({ ...BASE, chapeu: k }, {}, [112, 0, 800, 860], 200), `chapéu <code>${k}</code>`);
for (const k of Object.keys(CABELOS)) cartao('fig', boneco({ ...BASE, cabelo_tipo: k, cabelo: '#4A2E1C' }, {}, ROSTO, 200), `cabelo <code>${k}</code>`);
for (const k of Object.keys(CABELOS_TRAS)) cartao('fig', boneco({ ...BASE, cabelo_tras: k, cabelo_tipo: 'topo', cabelo: '#6B4127' }, {}, [112, 150, 800, 860], 200), `cabelo <code>cabelo_tras: '${k}'</code>`);
cartao('fig', boneco({ ...BASE, bigode: 'grosso' }, {}, ROSTO, 200), 'bigode <code>grosso</code>', 'autoridade, cético');
cartao('fig', boneco({ ...BASE, oculos: true, cilios: true }, {}, ROSTO, 200), '<code>oculos: true</code> · <code>cilios: true</code>', 'especialista · personagem feminina');
for (const k of Object.keys(PROPS)) cartao('fig', boneco(BASE, { pose: 'segura', prop: k }, [540, 760, 420, 420], 200), `prop <code>${k}</code>`, 'na mão direita');
// 6. efeitos (cada quadro "em dois")
const USO_FX = { abelha: 'asa bate em 2 quadros', brilho: 'pop de 0,27 s quando algo aparece', coracao: 'sobe e some', inseto: 'bicho voando (asa em 2 quadros)', nevoa: 'veneno/fumaça: cresce e some', coco: 'cocô com cheirinho (2 quadros)', anel: 'onda na água (deitado: true)' };
for (const [k, q] of [['abelha', 2], ['brilho', 4], ['coracao', 3], ['inseto', 2], ['nevoa', 4], ['coco', 2], ['anel', 4]]) for (let i = 0; i < q; i++) { const c = document.createElement('canvas'); c.width = c.height = 128; const f = k === 'nevoa' || k === 'anel' ? i * 2 : i; DESENHOS[k](c.getContext('2d'), f); cartao('fx', c, `<code>${k}</code> · quadro ${f + 1}`, i ? '' : USO_FX[k]); }
// 6b. bando (bichos em quantidade, quadros compartilhados)
const USO_PATO = { anda1: 'andando (passo 1)', anda2: 'andando (passo 2)', bica: 'bicando o chão/mato', alerta: 'cabeça para cima + "!"', nada1: 'nadando (balanço 1)', nada2: 'nadando (balanço 2)', corre1: 'correndo, asas abertas', corre2: 'correndo (2)', feliz: 'feliz, olho fechado', mergulha: 'rabo para cima, cabeça na água' };
for (const q of QUADROS_MARRECO) { const c = document.createElement('canvas'); c.width = 256; c.height = 320; marreco(c.getContext('2d'), q); c.style.width = '128px'; cartao('bando', c, `<code>${q}</code>`, USO_PATO[q]); }
// 7. curvas
const cj = await (await fetch('../../01-BASE/STICKMAN/BIBLIOTECA-3D/curvas.json')).json(), med = cj.medido_nos_virais.curvas_que_explicam;
const bz = ([x1, y1, x2, y2]) => { const bx = t => 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3, by = t => 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3;
  return x => { let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (bx(m) < x) a = m; else b = m; } return by((a + b) / 2); }; };
for (const [k, p] of Object.entries(cj.presets)) { const f = bz(p.bezier), pts = [], vel = []; let vmax = 0;
  for (let i = 0; i <= 60; i++) { const x = i / 60; pts.push([x, f(x)]); const xa = Math.max(0, x - 0.01), xb = Math.min(1, x + 0.01), v = (f(xb) - f(xa)) / (xb - xa); vel.push([x, v]); vmax = Math.max(vmax, Math.abs(v)); }
  const P = (x, y) => `${(8 + x * 114).toFixed(1)},${(88 - y * 70).toFixed(1)}`;
  const svg = `<svg viewBox="0 0 130 100"><line x1="8" y1="88" x2="122" y2="88" stroke="#ccc"/><line x1="8" y1="18" x2="122" y2="18" stroke="#eee"/>
    <polyline fill="none" stroke="#e07a2f" stroke-width="1.6" stroke-dasharray="3 2" points="${vel.map(([x, v]) => P(x, Math.abs(v) / vmax)).join(' ')}"/>
    <polyline fill="none" stroke="#2f6fd6" stroke-width="2.4" points="${pts.map(([x, y]) => P(x, y)).join(' ')}"/></svg>`;
  const cb = `cubic-bezier(${p.bezier.map(v => +v.toFixed(3)).join(',')})`, el = document.createElement('div');
  el.innerHTML = `<div class="curva">${svg}<div><div class="janela" style="max-width:90px"><img class="foto" src="catalogo/amostra.jpg" style="animation-timing-function:${cb}"></div></div></div><div class="trilho"><div class="bola" style="animation-timing-function:${cb}"></div></div>`;
  cartao('curvas', el, `<code>${k}</code> · <span class="d">${p.bezier.join(', ')}</span>`, `${p.uso}${med[k] ? ` · <b>medido ${med[k]}×</b> nos virais` : ''}`); }
// 8. receitas de plano
const R = [['Começo de plano (sempre)', 'já entra andando e assenta', 'ease_out', '0,5–1,2 s'], ['Fala / reação', 'push lento constante (+5%/s)', 'linear (deriva automática)', 'o plano'], ['Revelação ("em volta da horta inteira")', 'recuo + subida que freia devagar', 'freio_longo', '1,2–1,9 s'],
  ['Impacto (batida, tapa, pouso)', 'câmera PARA 0,4–0,8 s, ação acontece, depois estalo ou tremor', 'estalo + tremor', '0,3–0,5 s'], ['Troca de assunto no mesmo lugar', 'chicotada lateral', 'freio_longo', '0,7–1,6 s'],
  ['Pergunta / virada', 'crash zoom na boca/olho que vira a próxima cena', 'arranque_tardio', '0,4–0,8 s'], ['Fala marcante do cético', 'snap zoom no rosto', 'estalo', '0,3–0,4 s'], ['Clímax', 'órbita ou grua grande + câmera lenta', 'easy_ease (orbita: true)', '1–2,4 s'],
  ['Explicação (mecanismo)', 'push lento dentro do objeto (macro, fundo bem desfocado)', 'linear / suave', 'o plano'], ['Fim', 'recuo + subida ou corte seco no soco final', 'freio_longo', '1–2 s']];
$('receitas').innerHTML = '<tr><th>Batida</th><th>Câmera</th><th>Curva</th><th>Duração</th></tr>' + R.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td></tr>`).join('');
$('trans').innerHTML = '<tr><th>Transição</th><th>Duração</th><th>Como</th><th>Código</th></tr>' + [['Corte seco', '1 quadro', 'no início de uma palavra, câmera já andando no plano novo', "trans: 'corte' (padrão)"], ['Dissolve', '6 quadros (4–8)', 'mistura, câmera andando nos dois planos', "trans: 'dissolve'"],
  ['Branco/névoa', '8 quadros', 'clareia e a próxima cena surge', "trans: 'branco'"], ['Zoom pela boca', '12 + 5 quadros', 'arranque_tardio até a boca "o"; o escuro vira a próxima cena', 'receita: arranque_tardio + corte no pico'], ['Chicotada', '3–4 quadros de borrão', 'pan muito rápido, para com freio longo', 'freio_longo, giro grande']].map(r => `<tr>${r.map((v, i) => `<td>${i === 3 ? `<code>${v}</code>` : v}</td>`).join('')}</tr>`).join('');
// 10. assets
const man = await (await fetch('assets.json')).json();
for (const g of ['ceus', 'texturas', 'modelos']) for (const [k, d] of Object.entries(man[g])) { const i = new Image(); i.src = `catalogo/thumbs/${k}.jpg`; i.className = 'foto'; cartao('assets', i, `<code>${k}</code>`, `${{ ceus: 'céu', texturas: 'textura', modelos: 'modelo' }[g]} · ${d}`); }
// 11. kits
$('kits').innerHTML = '<tr><th>Kit</th><th>Peças</th><th>Uso</th></tr>' + [['mundo (todos)', 'ceu · chao (com relevo) · grama viva · arvoresLonge · poe/espalha (modelos CC0) · colinas', "await mundo.ceu(M, 'kloofendal_48d_partly_cloudy_puresky', { solAz: 35 })"],
  ['fazenda', 'girassol (nasce com passa_e_volta) · canteiro · couve (cresce) · abobora (nasce) · cerca', "F.girassol(M, [x, 0, z], { alt: 1.7, nasce: M.reacao('girassol') })"],
  ['arroz', 'agua (reflete o céu) · arrozal (cresce, doura, é comido do centro para fora) · taipa · retalho (estrada) · placa (texto pintado, nasce) · saco', "A.arrozal(M, { area: [x0, z0, x1, z1], cresce: 0.32, dourado: t => t > 53 ? 1 : 0 })"],
  ['bando / enxame', 'Bando: 200+ marrecos com estado(i, t) · Enxame: nuvem de 16 mil insetos (centro, raio, vivos)', "new M.Bando(M, { n: 200, estado: (i, t) => ({ pos, quadro: 'nada1' }) })"], ['próximos (criar quando o tema pedir)', 'futebol (campo, trave, bola, arquibancada) · cozinha · consultório · academia · cidade', 'um arquivo em motor/kits/']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><code>${r[2]}</code></td></tr>`).join('');
for (const [f, t] of [['cena-1', 'herói + muda na mão, câmera baixa, fundo desfocado'], ['cena-2', 'revelação aérea (freio longo)'], ['cena-3', 'cético rindo atrás da cerca (riso, ciclo de 5 quadros)'], ['cena-4', 'macro: abelhas (em dois) nos girassóis'], ['cena-5', 'horta cheia: abóboras nascem, cético chocado'], ['cena-9', 'marrecos: a fila na taipa (Bando, anda/bica)'], ['cena-6', 'marrecos: 200 cabeças sobem juntas com "!" (estalo)'], ['cena-7', 'marrecos: clímax com o Enxame e o céu escuro (look animado)'], ['cena-8', 'marrecos: arrozal dourado (arrozal cresce + doura)']]) {
  const i = new Image(); i.src = `catalogo/${f}.jpg`; i.className = 'foto'; cartao('cenas', i, f, t); }
// 12. look
$('look').innerHTML = '<tr><th>Medida</th><th>Virais (média)</th><th>Motor (padrão)</th></tr>' + [['Brilho médio (L)', '46–49', 'exposição 1,0 + curva ACES'], ['Saturação', '0,28–0,49 (média 0,40)', 'sat 1,16 + contraste 1,08 depois da curva (compensam a sombra arejada) → 0,38'], ['Vinheta (centro − cantos)', '8–15%', 'vinheta 0,14'], ['Grão', 'quase zero (1,1–1,25)', 'grão 0,006'],
  ['Sombra (5º percentil do brilho)', '0,10–0,16 (sombra arejada, nunca preto chapado)', 'preto 0,06 (tempestade/noite: 0,09 e azulada)'], ['Chão', 'foto real, sem repetição visível', 'chao(): 2 leituras + ruído; de longe vira a cor média (sem listras)'],
  ['Árvores', 'copa de folhas, borda recortada', 'arvoresLonge(): miolo escuro + cartões de folha com luz de copa'], ['Água', 'marola, reflexo do céu, turva', 'arroz.agua(): 2 marolas + barro + lentilha-d\'água fosca'],
  ['Fundo desfocado (nitidez centro ÷ borda)', '3,6–9,2', 'abertura 14–22 px, foco no personagem'], ['Boneco', 'branco puro, sem volume, sombra no chão', 'material que desfaz a curva de tom + sombra projetada'], ['Legenda', '1 palavra, branca, contorno preto, 70,3% da altura', 'Montserrat 800, 76 px, y = 1350']].map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('');
$('nav').innerHTML = [...document.querySelectorAll('section')].map(s => `<a href="#${s.id}">${s.querySelector('h2').textContent.replace(/^\d+\. /, '').split(' (')[0]}</a>`).join('');
window.pronto = true;
