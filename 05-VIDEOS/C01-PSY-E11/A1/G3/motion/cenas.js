// V-C01-PSY-E11-A1-G3 · Psyllium Etron · gancho "passa/fica" · ritmo de música · STICKMAN 3D
window.FOTOS = '../../03-PRODUTOS/P-ETRON-PSYLLIUM/fotos/';
const P = (poses, extra = {}) => persona({ x: 270, y: 1190, h: 640, poses, ...extra });
const PL = (poses) => persona({ x: 200, y: 1200, h: 520, poses });
const I = (chaves) => tres('intestino', { chaves });
const ES = (anda, x = {}) => ({ esteira: 1, anda, ...x });
const BIG = (o = {}) => foto('FRASCO-PSY.jpg', 340, 420, 400, 620, { fit: 'contain', ...o });
const CENAS = {
  1: () => fundo('sala') + P([[null, 'joinha', 'a']]) + ilu('jeans', 560, 520, 300, { w: 'calça' }) + ok(700, 480, 130, { w: 'respiração' }),
  2: () => fundo('raios', '#FFC53D', '#FFB31A') + P([[null, 'acenando', 'b'], ['fica', 'apontando_baixo', 'b']]) + grande('FICA AQUI', 470, 900, 110, { w: 'fica' }),
  3: () => I([[null, { balao: 1, infla: .3 }], ['inchada', { balao: 1, infla: 1, treme: 1 }], ['gordura', { balao: 0, ...ES(0) }]]) +
     P([[null, 'pensando', 'a'], ['inchada', 'dor_barriga', 'a'], ['gordura', 'surpreso', 'b']]) + ilu('door', 560, 430, 160, { w: 'banheiro', o: 'inchada' }) +
     etq('GORDURA', 470, 960, { w: 'gordura', tipo: 'nao', som: 'nao', s: 46 }) + etq('INTESTINO PARADO', 440, 1050, { w: 'intestino', s: 44 }),
  4: () => I([[null, ES(.6)]]) + P([[null, 'apresentando', 'a']]) + etq('INTESTINO = ESTEIRA', 440, 1010, { w: 'esteira', s: 44 }),
  5: () => I([[null, ES(.2)], ['anda', ES(1.2)]]) + P([[null, 'apontando', 'a'], ['banheiro', 'joinha', 'a']]) +
     etq('ENTRA', 470, 940, { w: 'entra', s: 44 }) + etq('ANDA', 470, 1030, { w: 'anda', s: 44 }) + etq('BANHEIRO ✓', 470, 1120, { w: 'banheiro', tipo: 'sim', s: 44 }),
  6: () => I([[null, ES(1.2)]]) + P([[null, 'joinha', 'b']]) + grande('SIMPLES.', 440, 960, 110, { w: 'simples' }),
  7: () => I([[null, ES(.4)], ['fibra', ES(1, { fibra: 1 })], ['água', ES(1.4, { fibra: 1, agua: 1 })]]) + P([[null, 'apontando', 'c']]) +
     etq('FIBRA', 470, 960, { w: 'fibra', tipo: 'sim', s: 48 }) + etq('ÁGUA', 470, 1050, { w: 'água', tipo: 'sim', s: 48 }),
  8: () => I([[null, ES(1.4, { fibra: 1 })]]) + P([[null, 'pensando', 'b']]) + grande('?', 640, 900, 180, { w: 'pior' }),
  9: () => I([[null, ES(1)], ['para', ES(0)], ['incha', { balao: 1, infla: 1, treme: 1 }]]) + P([[null, 'surpreso', 'a'], ['incha', 'dor_barriga', 'b']]) +
     etq('PARA', 470, 940, { w: 'para', tipo: 'nao', som: 'nao', s: 44 }) + etq('FICA', 470, 1030, { w: 'fica', tipo: 'nao', som: 'nao', s: 44 }) + etq('INCHA', 470, 1120, { w: 'incha', tipo: 'nao', som: 'nao', s: 44 }),
  10: () => I([[null, { mamao: 1 }]]) + P([[null, 'joinha', 'b'], ['enjoa', 'cansado', 'b']]) + xis(620, 960, 140, { w: 'enjoa' }),
  11: () => I([[null, { laxante: 1 }]]) + P([[null, 'pensando', 'b'], ['todo', 'bravo', 'a']]) + etq('NÃO É PRA TODO DIA', 440, 1010, { w: 'todo', tipo: 'nao', som: 'nao', s: 42 }),
  12: () => I([[null, { copo: 1, gosma: 0 }], ['gosma', { copo: 1, gosma: 1 }]]) + P([[null, 'surpreso', 'b'], ['gosma', 'dor_barriga', 'c']]) + etq('GOSMA', 470, 1010, { w: 'gosma', tipo: 'nao', som: 'nao', s: 50 }),
  13: () => I([[null, { semente: 1, gel: 0 }], ['água', { semente: 1, gel: 1 }], ['esteira', ES(1.3, { fibra: 1 })]]) + P([[null, 'apresentando', 'a'], ['gel', 'surpreso', 'c']]) +
     etq('+ ÁGUA = GEL', 440, 1010, { w: 'gel', tipo: 'sim', s: 44 }),
  14: () => I([[null, { gel: 1 }]]) + P([[null, 'apresentando', 'b'], ['saciedade', 'joinha', 'a'], ['emagrecer', 'comemorando', 'b'], ['milagre', 'pensando', 'a']]) +
     etq('SACIEDADE', 470, 930, { w: 'saciedade', tipo: 'sim', s: 44 }) + etq('MENOS BELISCAR', 440, 1020, { w: 'beliscar', tipo: 'sim', s: 42 }) + etq('PODE AJUDAR', 470, 1110, { w: 'ajudar', s: 44 }),
  15: () => I([[null, { capsula: 0 }], ['cápsula', { capsula: 1 }]]) + P([[null, 'surpreso', 'a'], ['cápsula', 'comemorando', 'a']]) +
     lista(470, 920, ['2 CÁPSULAS', 'SEM GOSTO', 'SEM GOSMA'], { ws: ['duas', 'gosto', 'gosma'] }),
  16: () => I([[null, ES(0)], ['anda', ES(1.4, { fibra: 1 })]]) + P([[null, 'pensando', 'c'], ['anda', 'comemorando', 'c']]) + titulo('COM FIBRA, ELA ANDA', { w: 'anda', top: 1010, s: 84 }),
  17: () => fundo('raios', '#2E8B57', '#26784A') + BIG({ w: 'pote' }) + etq('1 MÊS', 220, 1060, { w: 'mês', tipo: 'sim', s: 48 }) + etq('< R$ 2 POR DIA', 450, 1060, { w: 'dois', tipo: 'sim', s: 44 }) + PL([[null, 'apresentando', 'a']]),
  18: () => fundo('sala') + P([[null, 'pensando', 'a'], ['melhor', 'comemorando', 'a']]) + etq('VALE TESTAR', 470, 470, { w: 'testar', tipo: 'sim', s: 50 }) +
     ilu('jeans', 560, 600, 260, { w: 'calça' }) + ok(700, 580, 120, { w: 'fechar' }),
  19: () => fundo('raios', '#2E8B57', '#26784A') + BIG({ w: 'carrinho' }) + PL([[null, 'acenando', 'b'], ['carrinho', 'apontando_baixo', 'a']]) + botaoCarrinho(300, 1080, 'TOCA NO CARRINHO', { w: 'carrinho' }),
};
const ROTEIRO = Array.from({ length: 19 }, (_, i) => [i + 1, [i]]);
