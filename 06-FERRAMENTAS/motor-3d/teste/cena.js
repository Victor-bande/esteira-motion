// teste/cena.js · v1 · 06/12/2026 · vídeo teste do motor 2D-em-3D: "Seu Tonho e os girassóis" (~10 s)
// Cada vídeo novo = só um arquivo destes: monta o mundo com o kit do tema, põe os bonecos, marca as ações nas palavras e escreve os planos.
export default async function (M) {
  const { mundo, fazenda: F } = M;
  // ---------- mundo ----------
  await mundo.ceu(M, 'kloofendal_48d_partly_cloudy_puresky', { solAz: 35, luzAmb: 0.6, sol: 2.8 });
  mundo.chao(M, 'grass_path_2', { cor: '#93ad5e', cor2: '#6f8f3c', relevo: { plano: 60, alt: 30 } });
  const terra = mundo.chao(M, 'forest_ground_04', { tam: 11, rep: 2.2, y: 0.008 }); terra.scale.set(1, 1, 0.92);
  mundo.grama(M, { area: [-42, -40, 42, 40], dens: 60, larg: 0.028, alt: [0.2, 0.46], cores: ['#2d5418', '#4a7a24', '#7c9c34'], excluir: [[-5.2, -4.8, 5.2, 4.8]], densFn: (x, z) => Math.max(0.12, 1 - Math.hypot(x, z) / 36) });
  mundo.arvoresLonge(M, { n: 110 });
  for (const x of [-3, -1, 1, 3]) F.canteiro(M, [x, 0], { comp: 6 });
  F.cerca(M, [-13, -8], [13, -8]);
  // girassóis em volta da horta inteira (viram para a câmera principal / para o sol)
  const frente = [];
  for (let i = 0, x = -5; x <= 5.01; x += 0.85, i++) {
    if (Math.abs(x - 0.95) > 0.3) { const g = F.girassol(M, [x, 0, 4.4], { alt: 1.65 + (i % 3) * 0.12, olha: [x * 0.6, 30], fase: i }); frente.push([x, 1.65 + (i % 3) * 0.12]); }
    F.girassol(M, [x, 0, -4.4], { alt: 1.7 + (i % 2) * 0.15, olha: [x, 30], fase: i + 20 }); }
  for (let z = -3.55; z <= 3.6; z += 0.85) { F.girassol(M, [-5, 0, z], { alt: 1.75, olha: [-2, 30], fase: z * 3 }); F.girassol(M, [5, 0, z], { alt: 1.72, olha: [2, 30], fase: z * 5 }); }
  F.girassol(M, [0.95, 0, 4.4], { alt: 1.7, olha: [0.5, 30], nasce: M.reacao('girassol') });      // o último, que ele planta agora
  // horta: couves que crescem e abóboras que nascem em "horta"
  const tH = M.p('horta', 2);
  for (const x of [-3, -1, 1, 3]) for (const dx of [-0.3, 0.3]) for (let z = -2.6; z <= 2.61; z += 0.75) F.couve(M, [x + dx, 0.28, z + (dx > 0 ? 0.35 : 0)], { escala: 0.9, cresce: [tH + 0.1 + Math.abs(z) * 0.03, 1.55] });
  let k = 0; for (const x of [-3, -1, 1, 3]) for (const z of [-1.9, 0.1, 2.1]) F.abobora(M, [x, 0.27, z], { escala: 1.05, nasce: tH + 0.06 + (k++ % 6) * 0.05, giro: k });
  // fundo: árvores, arbustos, pedras, flores (CC0 Poly Haven)
  for (const [x, z, s] of [[-13, -17, 1.1], [15, -19, 1.25], [-21, 3, 1.0], [24, -4, 1.15]]) await mundo.poe(M, 'island_tree_02', [x, 0, z], { escala: s, giro: x * 7, sombra: false });
  const nucleo = [[-6.2, -9.6, 6.2, 10.5]];
  await mundo.espalha(M, 'shrub_02', { area: [-28, -26, 28, -9.5], n: 9, escala: [1.2, 1.8], semente: 11 });
  await mundo.espalha(M, 'shrub_04', { area: [-26, 11, 26, 26], n: 6, escala: [1.2, 1.7], semente: 12 });
  await mundo.espalha(M, 'boulder_01', { area: [-25, -22, 25, 22], n: 4, escala: [0.5, 0.9], excluir: nucleo, semente: 13 });
  await mundo.espalha(M, 'grass_medium_01', { area: [-16, -15, 16, 16], n: 40, escala: [0.8, 1.3], excluir: nucleo, semente: 14, sombra: false });
  await mundo.espalha(M, 'flower_gazania', { area: [-12, -11, 12, -8.3], n: 22, escala: [1.2, 1.8], semente: 15, sombra: false });
  await mundo.espalha(M, 'dandelion_01', { area: [-18, -16, 18, 18], n: 30, escala: [1, 1.5], excluir: nucleo, semente: 16, sombra: false });
  await mundo.poe(M, 'wooden_crate_01', [5.2, 0, -9.3], { escala: 1.1, giro: 20 });
  // ---------- bonecos (nossos: Seu Tonho, o herói calmo · Juca, o vizinho cético) ----------
  const tonho = new M.Boneco(M, M.ELENCO.tonho, [0.15, 0, 5.25]);
  const juca = new M.Boneco(M, M.ELENCO.juca, [2.6, 0, -8.75]);
  tonho.em(0, { pose: 'planta', expr: 'calmo', prop: 'muda', olhar: [12, 10] })
       .em(M.reacao('girassol'), { pose: 'segura', expr: 'feliz', prop: null, olhar: [10, 0] })
       .em(7.6, { pose: 'cintura', expr: 'orgulho', olhar: [0, 0] });
  juca.em(0, { pose: 'encostado', expr: 'deboche', olhar: [-14, 4] })
      .em(M.reacao('riu'), { pose: 'riso', expr: 'riso', acao: 'riso' })
      .em(M.p('vai'), { pose: 'aponta_e', expr: 'deboche', acao: null, olhar: [0, 0] })
      .em(7.6, { pos: [2.0, 0, 7.2], pose: 'parado', expr: 'serio', olhar: [-15, 0] })
      .em(M.reacao('nunca'), { expr: 'chocado' });
  // ---------- efeitos: abelhas chegam pelas flores (em dois), brilhos quando a horta enche ----------
  const tA = M.p('abelhas'), flor = x => frente.find(f => Math.abs(f[0] - x) < 0.1);
  [[-2.45, 0, -0.1], [-1.6, 0.25, 0.1], [-1.6, 0.5, -0.12], [-0.75, 0.75, 0.08]].forEach(([x, atraso, dx], i) => { const a = flor(x)[1];
    new M.Efeito(M, 'abelha', { caminho: M.voo([x + 1.0, a + 0.75, 5.3], [x + dx, a + 0.16, 4.62], tA + atraso, 0.7, 0.06, i * 2), vida: [tA + atraso - 0.05, 99], tam: 0.2 }); });
  for (const [x, z, d] of [[-2.6, 1.0, 0], [1.4, -0.6, 0.1], [3.2, 1.8, 0.2], [-0.7, 2.6, 0.15]]) new M.Efeito(M, 'brilho', { caminho: () => [x, 0.9, z], vida: [tH + 0.1 + d, tH + 0.37 + d], tam: 0.6 });
  // ---------- planos (câmera nas curvas medidas nos virais) ----------
  const tJ = M.p('o'), tV = M.p('vai'), tM = M.p('mas'), tE = 7.66;
  return {
    duracao: 10.0,
    falas: { viz: 'juca' },
    planos: [
      { ini: 0, fov: 46, foco: 'alvo', abertura: 15, sombra: [0, 0, 2], chaves: [
        { t: 0, pos: [-1.25, 0.85, 8.7], alvo: [0.3, 1.0, 5.2] },
        { t: 1.45, pos: [-0.6, 0.82, 7.55], alvo: [0.38, 1.02, 5.2], curva: 'ease_out' },
        { t: 2.95, pos: [-3.0, 13.5, 16.5], alvo: [0, 0.2, 0], curva: 'freio_longo', fov: 50 } ] },
      { ini: tJ - 0.01, fov: 44, foco: 'juca', abertura: 16, sombra: [2, 0, -6], chaves: [
        { t: tJ, pos: [1.0, 0.7, -5.3], alvo: [2.45, 1.25, -8.7] },
        { t: tJ + 0.8, pos: [1.55, 0.78, -6.05], alvo: [2.55, 1.3, -8.7], curva: 'ease_out' },
        { t: tV - 0.02, pos: [1.68, 0.8, -6.3], alvo: [2.58, 1.32, -8.7], curva: 'linear' },
        { t: tV + 0.38, pos: [2.15, 1.32, -6.75], alvo: [2.6, 1.32, -8.75], curva: 'estalo', fov: 42 } ] },
      { ini: tM - 0.03, trans: 'dissolve', fov: 50, foco: 'alvo', abertura: 22, sombra: [-1, 0, 4], chaves: [
        { t: tM - 0.03, pos: [-2.75, 1.5, 6.55], alvo: [-2.45, 1.78, 4.45] },
        { t: 7.7, pos: [-1.3, 1.55, 6.45], alvo: [-1.15, 1.82, 4.45], curva: 'easy_ease' } ] },
      { ini: tE, fov: 48, foco: 'alvo', abertura: 14, sombra: [0, 0, 2], chaves: [
        { t: tE, pos: [0.45, 0.8, 7.55], alvo: [0.2, 1.15, 5.25] },
        { t: 9.35, pos: [0.9, 5.2, 14.5], alvo: [0.3, 0.6, 0.5], curva: 'freio_longo', fov: 50 } ] },
    ],
  };
}
