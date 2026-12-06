// elenco.js · v1 · 06/12/2026 · o NOSSO elenco fixo (reutilizar em todo vídeo: new M.Boneco(M, ELENCO.tonho, [x, 0, z]))
// Identidade = chapéu + roupa + cabelo/pelo facial (o rosto é sempre o mesmo kit). Personagem novo: copie uma ficha e troque 2–3 peças.
export const ELENCO = {
  tonho: { nome: 'tonho', papel: 'herói calmo do campo (agricultura)', roupa: 'jardineira', cor: '#3E6DB5', camisa: '#F2C14E', chapeu: 'palha', fita: '#C0392B', cabelo_tipo: 'lados', cabelo: '#A7ADB4' },
  juca:  { nome: 'juca', papel: 'o cético que zomba (vizinho, chefe, tio)', roupa: 'camisa', cor: '#4F9D69', cinto: '#6B4226', chapeu: 'bone', boneCor: '#D9483B', cabelo_tipo: 'franja', cabelo: '#2B1D14', bigode: 'grosso' },
  lia:   { nome: 'lia', papel: 'a especialista que explica (médica, nutricionista, cientista)', roupa: 'jaleco', camisa: '#5B8DD6', cabelo_tras: 'coque', cabelo_tipo: 'topo', cabelo: '#3B2518', oculos: true, cilios: true },
  malu:  { nome: 'malu', papel: 'a persona da conta C01 (mulher, saúde e bem-estar)', roupa: 'vestido', cor: '#E86A5A', cabelo_tras: 'longo', cabelo_tipo: 'topo', cabelo: '#6B4127', cilios: true },
  ze:    { nome: 'ze', papel: 'atleta / jogador (futebol)', roupa: 'uniforme', cor: '#1F8A4C', cor2: '#FFFFFF', cor3: '#F2C14E', numero: '10', chapeu: 'faixa', faixaCor: '#E63946', cabelo_tipo: 'franja', cabelo: '#1E140E' },
  peao:  { nome: 'peao', papel: 'trabalhador / figurante de obra', roupa: 'camisa', cor: '#D9822B', chapeu: 'capacete', capaceteCor: '#F5C518', cabelo_tipo: 'lados', cabelo: '#2B1D14' },
  figurante: { nome: 'figurante', papel: 'multidão (cores dessaturadas, clonar)', roupa: 'lisa', cor: '#8A8F7A', chapeu: 'bone', boneCor: '#7A7F86' },
};
