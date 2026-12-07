// mundo.js · v2 · 07/12/2026 · o cenário 3D: céu, sol, chão com textura real, grama viva, modelos CC0 espalhados, colinas e névoa.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { ACES_INV } from './chapado.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const h2 = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export function ruido2(x, z) { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return (h2(ix, iz) * (1 - u) + h2(ix + 1, iz) * u) * (1 - v) + (h2(ix, iz + 1) * (1 - u) + h2(ix + 1, iz + 1) * u) * v; }
export const GLSL_RUIDO = `float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido2(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3.0-2.0*f); return mix(mix(h2(i), h2(i+vec2(1,0)), u.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), u.x), u.y); }`;
const A = 'assets/';
const texCache = {};
export function textura(M, nome, rep = 1) {
  const k = nome + rep; if (texCache[k]) return texCache[k]; const L = M.texLoader, base = `${A}texturas/${nome}/`;
  const prep = (t, srgb) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return texCache[k] = { map: prep(L.load(base + 'cor.jpg'), true), normalMap: prep(L.load(base + 'normal.jpg')), arm: prep(L.load(base + 'arm.jpg')) };
}
export function materialPBR(M, nome, { rep = 1, cor = '#ffffff', normal = 1 } = {}) {
  const t = textura(M, nome, rep);
  return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, normalScale: new THREE.Vector2(normal, normal), roughnessMap: t.arm, aoMap: t.arm, color: cor, roughness: 1, metalness: 0 });
}
// ---------- céu: foto do céu (fundo) + HDR (luz) + sol na direção certa ----------
export async function ceu(M, nome, { giro = 0, solAz = null, ganho = 1, luzAmb = 0.55, sol = 2.6, corSol = '#fff1dc', nevoa = 0.0035 } = {}) {
  const hdr = await new RGBELoader().setDataType(THREE.FloatType).loadAsync(`${A}ceus/${nome}/luz.hdr`);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(M.renderer); M.cena.environment = pm.fromEquirectangular(hdr).texture;
  M.cena.environmentIntensity = luzAmb;
  // sol = pixel mais forte do HDR
  const { data, width: w, height: h } = hdr.image, st = data.length / (w * h); let best = -1, bi = 0;
  for (let i = 0; i < w * h; i++) { const l = data[i * st] * 0.2126 + data[i * st + 1] * 0.7152 + data[i * st + 2] * 0.0722; if (l > best) { best = l; bi = i; } }
  const x = bi % w, y = Math.floor(bi / w), el = Math.PI / 2 - (y + 0.5) / h * Math.PI, fi = ((x + 0.5) / w - 0.5) * 2 * Math.PI;
  const d0 = new THREE.Vector3(Math.cos(fi) * Math.cos(el), Math.sin(el), Math.sin(fi) * Math.cos(el));
  if (solAz != null) giro = Math.atan2(d0.x, d0.z) * 180 / Math.PI - solAz;   // gira o céu para o sol ficar onde a cena pede
  M.cena.environmentRotation.y = -giro * Math.PI / 180; M.ceuGiro = giro;
  const d = d0.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), -giro * Math.PI / 180);
  if (d.y < 0.35) { d.y = 0.35; d.normalize(); }   // sol nunca rasante demais (sombra longa estoura o mapa)
  M.solDir = d; const L = new THREE.DirectionalLight(corSol, sol); L.castShadow = true; const s = L.shadow;
  s.mapSize.set(4096, 4096); s.bias = -0.0003; s.normalBias = 0.03; s.radius = 3; Object.assign(s.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 200 });
  M.cena.add(L, L.target); M.sol = L; M.solAlvo([0, 0, 0]);
  // cúpula com a foto do céu (desfaz a curva de tom para a foto sair igual)
  M.u.ceu.value = ganho; M.solBase = sol; M.ambBase = luzAmb;
  const tex = await M.texLoader.loadAsync(`${A}ceus/${nome}/fundo.jpg`); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: true, fog: false,
    uniforms: { mapa: { value: tex }, giro: { value: giro * Math.PI / 180 }, ganho: M.u.ceu, expo: M.u.expo, recorte: { value: 2304 / 4096 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: ACES_INV + `uniform sampler2D mapa; uniform float giro, ganho, expo, recorte; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float c = cos(giro), s = sin(giro); d.xz = mat2(c, -s, s, c) * d.xz;
        float u = atan(d.z, d.x) * 0.15915494 + 0.5; float v = acos(clamp(d.y, -1.0, 1.0)) * 0.31830989 / recorte;
        vec3 cor = texture2D(mapa, vec2(u, 1.0 - min(v, 0.995))).rgb; gl_FragColor = vec4(acesInv(cor * ganho) / expo, 1.0); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1500, 64, 32), mat); dome.renderOrder = -1; M.cena.add(dome);
  // névoa com a cor do horizonte (perspectiva aérea dos virais)
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 4; const cx = cv.getContext('2d'); cx.drawImage(tex.image, 0, tex.image.height * 0.86, tex.image.width, tex.image.height * 0.06, 0, 0, 64, 4);
  const px = cx.getImageData(0, 0, 64, 4).data; let r = 0, g = 0, b = 0; for (let i = 0; i < px.length; i += 4) { r += px[i]; g += px[i + 1]; b += px[i + 2]; } const n = px.length / 4;
  const hz = new THREE.Color(r / n / 255, g / n / 255, b / n / 255).convertSRGBToLinear(); const inv = v => { v = Math.min(v, 0.985); const a = 2.43 * v - 2.51, bb = 0.59 * v - 0.03, cc = 0.14 * v; return (-bb - Math.sqrt(bb * bb - 4 * a * cc)) / (2 * a); };
  M.corHorizonte = new THREE.Color(inv(hz.r) / M.u.expo.value, inv(hz.g) / M.u.expo.value, inv(hz.b) / M.u.expo.value);
  M.cena.fog = new THREE.FogExp2(M.corHorizonte, nevoa);
}
// ---------- chão: textura real com variação grande (quebra a repetição) ----------
export function alturaRelevo(x, z, plano = 70, alt = 32) { const r = Math.hypot(x, z), k = Math.min(1, Math.max(0, (r - plano) / (plano * 2.5))), kk = k * k * (3 - 2 * k);
  return kk * (ruido2(x * 0.0045, z * 0.0045) * alt + ruido2(x * 0.017 + 3, z * 0.017) * alt * 0.1) - 0.02 * kk; }
export function chao(M, nome, { tam = 1400, rep = 3.5, cor = '#ffffff', macro = 0.35, cor2 = null, y = 0, relevo = false } = {}) {
  const mat = materialPBR(M, nome, { rep: tam / rep, cor });
  const c2 = new THREE.Color(cor2 || cor);
  mat.onBeforeCompile = s => { s.uniforms.cor2 = { value: c2 };
    s.vertexShader = 'varying vec3 vMundo;\n' + s.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vMundo = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    // sem repetição: 2 leituras da textura (escala e giro diferentes) misturadas por ruído; de longe vira a cor média e perde o relevo (nada de listras de gramado)
    s.fragmentShader = 'varying vec3 vMundo; uniform vec3 cor2; float fadeLonge;\n' + GLSL_RUIDO + '\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * vMapUv * 0.61 + vec2(0.37, 0.71);
      vec4 tx = mix(texture2D(map, vMapUv), texture2D(map, uvB), smoothstep(0.3, 0.7, ruido2(vMundo.xz * 0.07 + 3.1)));
      fadeLonge = smoothstep(18.0, 80.0, length(vMundo - cameraPosition));
      tx.rgb = mix(tx.rgb, texture2D(map, vMapUv, 7.0).rgb, fadeLonge * 0.8); diffuseColor *= tx;
      float n1 = ruido2(vMundo.xz * 0.035), n2 = ruido2(vMundo.xz * 0.11 + 7.0); diffuseColor.rgb *= mix(vec3(1.0), cor2 / max(diffuse, vec3(0.001)), smoothstep(0.35, 0.75, n1));
      diffuseColor.rgb *= 1.0 + ${macro.toFixed(3)} * (n2 - 0.5); diffuseColor.rgb *= mix(vec3(0.9, 0.98, 0.84), vec3(1.08, 1.05, 0.9), ruido2(vMundo.xz * 0.009 + 1.7));`).replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale * (1.0 - fadeLonge);')); };
  const seg = relevo ? 400 : 1, g = new THREE.PlaneGeometry(tam, tam, seg, seg); g.rotateX(-Math.PI / 2);
  if (relevo) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, alturaRelevo(p.getX(i), p.getZ(i), relevo.plano, relevo.alt)); g.computeVertexNormals(); M.relevo = relevo; }
  const m = new THREE.Mesh(g, mat); m.position.y = y; m.receiveShadow = true; M.cena.add(m); return m;
}
// ---------- grama viva (lâminas 3D com vento) ----------
export function grama(M, { area = [-30, -30, 30, 30], dens = 40, alt = [0.22, 0.5], larg = 0.05, cores = ['#3f6f22', '#7fae35', '#a8c24a'], excluir = [], semente = 7, densFn = null, maxN = 400000, y = 0 } = {}) {
  const S = 4, pos = [], uv = [], idx = [];
  for (let i = 0; i <= S; i++) { const v = i / S, w = larg / 2 * (1 - Math.pow(v, 1.6)), z = 0.18 * v * v; pos.push(-w, v, z, w, v, z); uv.push(0, v, 1, v); }
  for (let i = 0; i < S; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));   // normais para cima = grama macia
  const r = rng(semente), [x0, z0, x1, z1] = area, n = Math.min(maxN, Math.round((x1 - x0) * (z1 - z0) * dens));
  const mats = [], cols = [], C = cores.map(c => new THREE.Color(c)), tmp = new THREE.Color(), o = new THREE.Object3D();
  for (let i = 0; i < n * 1.3 && mats.length < n; i++) {
    const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0);
    if (excluir.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)) continue;
    if (densFn && r() > densFn(x, z)) continue;
    const pat = ruido2(x * 0.18, z * 0.18), h = alt[0] + (alt[1] - alt[0]) * (0.35 * r() + 0.65 * pat);
    o.position.set(x, y, z); o.rotation.set(0, r() * Math.PI * 2, 0); o.scale.set(0.8 + r() * 0.6, h, 1); o.updateMatrix(); mats.push(o.matrix.clone());
    const k = Math.min(1.999, pat * 1.4 + r() * 0.6); tmp.copy(C[Math.floor(k)]).lerp(C[Math.floor(k) + 1] || C[Math.floor(k)], k % 1); cols.push(tmp.clone());
  }
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide });
  mat.onBeforeCompile = s => { s.uniforms.uTempo = M.u.tempo;
    s.vertexShader = 'uniform float uTempo; varying float vH;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vH = uv.y; vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      float fase = mvPosition.x * 0.35 + mvPosition.z * 0.22; float vento = sin(uTempo * 1.6 + fase) * 0.65 + sin(uTempo * 3.3 + fase * 2.1) * 0.25;
      mvPosition.x += vento * 0.10 * vH * vH; mvPosition.z += vento * 0.04 * vH * vH;
      mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = 'varying float vH;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= mix(0.32, 1.08, vH);'); };
  const im = new THREE.InstancedMesh(g, mat, mats.length); mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); });
  im.receiveShadow = true; im.frustumCulled = false; M.cena.add(im); return im;
}
// ---------- modelos CC0 (Poly Haven) ----------
const modCache = {};
export async function modelo(M, nome) {
  if (!modCache[nome]) modCache[nome] = (async () => { const g = await new GLTFLoader().loadAsync(`${A}modelos/${nome}/${nome}_1k.gltf`); const s = g.scene;
    s.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; const m = o.material; if (m.alphaTest > 0 || m.transparent) { m.alphaTest = 0.5; m.transparent = false; m.alphaToCoverage = true; m.side = THREE.DoubleSide; } } });
    return s; })();
  return (await modCache[nome]).clone();
}
export async function poe(M, nome, pos, { escala = 1, giro = 0, sombra = true } = {}) {
  const o = await modelo(M, nome); o.position.set(...pos); o.rotation.y = giro * Math.PI / 180; o.scale.setScalar(escala);
  if (!sombra) o.traverse(m => { if (m.isMesh) m.castShadow = false; }); M.cena.add(o); return o;
}
export async function espalha(M, nome, { area, n, escala = [0.8, 1.2], excluir = [], semente = 3, sombra = true, longe = null }) {
  const r = rng(semente), [x0, z0, x1, z1] = area, out = [];
  for (let i = 0; i < n * 4 && out.length < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0);
    if (excluir.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)) continue; if (longe && Math.hypot(x - longe[0], z - longe[1]) < longe[2]) continue;
    out.push(await poe(M, nome, [x, 0, z], { escala: escala[0] + r() * (escala[1] - escala[0]), giro: r() * 360, sombra })); }
  return out;
}
// ---------- árvores (copa de folhas, não de massinha): miolo escuro + cartões de folhas com luz de copa ----------
let TF = null;
function texFolhas() {   // cacho de folhas desenhado (tons de cinza; a cor vem de cada árvore)
  if (TF) return TF; const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), r = rng(31);
  for (let i = 0; i < 150; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 92, x = N / 2 + Math.cos(a) * d, y = N / 2 + Math.sin(a) * d, L = 22 + r() * 18, w = 9 + r() * 6, g = Math.round(150 + r() * 105);
    c.save(); c.translate(x, y); c.rotate(r() * 6.283); c.beginPath(); c.moveTo(-L / 2, 0); c.quadraticCurveTo(0, -w, L / 2, 0); c.quadraticCurveTo(0, w, -L / 2, 0);
    c.fillStyle = `rgb(${g},${g},${g})`; c.fill(); c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
  TF = new THREE.CanvasTexture(cv); TF.colorSpace = THREE.SRGBColorSpace; TF.anisotropy = 8; return TF;
}
const BLOBS = [[0, 2.4, 0, 1.25], [0.8, 2.9, 0.5, 1.1], [-0.7, 2.7, 0.4, 1.15], [0.5, 3.4, -0.6, 1.0]];   // x, y, z, raio da copa (tamanho 1)
export function arvoresLonge(M, { n = 90, raio = [70, 420], semente = 21, cores = ['#2f5a22', '#3d6b28', '#4b7a2e'], folhas = 64, pos = null } = {}) {
  const r = rng(semente), copa = [], C = cores.map(c => new THREE.Color(c));
  for (const [bx, by, bz, br] of BLOBS) { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position;
    for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j), k = 1 + (ruido2(x * 3 + bx * 5, z * 3 + y * 2) - 0.5) * 0.4 + (ruido2(x * 7 + 9, y * 7 + z * 3) - 0.5) * 0.18;
      p.setXYZ(j, x * k * br * 0.88, y * k * br * 0.8, z * k * br * 0.88); }
    g.computeVertexNormals(); g.translate(bx, by, bz); copa.push(g); }
  const gc = mergeGeometries(copa), gt = new THREE.CylinderGeometry(0.12, 0.26, 2.4, 7).translate(0, 1.2, 0);
  const mc = new THREE.MeshStandardMaterial({ roughness: 0.95 }), mt = new THREE.MeshStandardMaterial({ color: '#4a3526', roughness: 0.95 });
  mc.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= 0.55;'); };   // miolo na sombra das folhas
  const lugares = [];
  for (let i = 0; i < n; i++) { let x, z; if (pos) [x, z] = pos[i]; else { const a = r() * Math.PI * 2, d = raio[0] + r() * (raio[1] - raio[0]); x = Math.cos(a) * d; z = Math.sin(a) * d; }
    lugares.push([x, M.relevo ? alturaRelevo(x, z, M.relevo.plano, M.relevo.alt) - 0.3 : 0, z, 1.6 + r() * 2.2, r() * 6, 0.8 + r() * 0.5]); }
  n = lugares.length;
  const ic = new THREE.InstancedMesh(gc, mc, n), it = new THREE.InstancedMesh(gt, mt, n), o = new THREE.Object3D();
  // cartões de folha: na casca de cada bolha, normal = da copa (a copa acende como uma nuvem, borda recortada de folha)
  const gf = new THREE.PlaneGeometry(1, 1), nf = n * folhas, mf = new THREE.MeshStandardMaterial({ map: texFolhas(), alphaTest: 0.45, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.85 });
  const fol = new THREE.InstancedMesh(gf, mf, nf), aN = new Float32Array(nf * 3), q = new THREE.Object3D(), v = new THREE.Vector3(), cc = new THREE.Color();
  let k = 0;
  lugares.forEach(([x, y, z, s, gir, ey], i) => { o.position.set(x, y, z); o.rotation.set(0, gir, 0); o.scale.set(s, s * ey, s); o.updateMatrix();
    ic.setMatrixAt(i, o.matrix); it.setMatrixAt(i, o.matrix); const ci = C[i % C.length]; ic.setColorAt(i, ci);
    const centro = new THREE.Vector3(0.15, 2.9, 0.05).applyMatrix4(o.matrix);
    for (let f = 0; f < folhas; f++) { const [bx, by, bz, br] = BLOBS[f % BLOBS.length]; v.set(r() * 2 - 1, r() * 2 - 1.1, r() * 2 - 1).normalize();
      q.position.set(bx + v.x * br * (0.78 + r() * 0.2), by + v.y * br * 0.72 * (0.78 + r() * 0.2), bz + v.z * br * (0.78 + r() * 0.2)).applyMatrix4(o.matrix);
      q.rotation.set(r() * 6.28, r() * 6.28, r() * 6.28); q.scale.setScalar(s * (0.75 + r() * 0.45)); q.updateMatrix(); fol.setMatrixAt(k, q.matrix);
      const nn = q.position.clone().sub(centro).normalize(); aN.set([nn.x, nn.y, nn.z], k * 3);
      fol.setColorAt(k, cc.copy(ci).multiplyScalar(0.85 + r() * 0.35)); k++; } });
  gf.setAttribute('aNrm', new THREE.InstancedBufferAttribute(aN, 3));
  mf.onBeforeCompile = s => { s.uniforms.uTempo = M.u.tempo;
    s.vertexShader = 'attribute vec3 aNrm; uniform float uTempo;\n' + s.vertexShader.replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n transformedNormal = normalize(normalMatrix * aNrm);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.xy += sin(uTempo * 1.7 + instanceMatrix[3].x * 0.3 + instanceMatrix[3].z * 0.2) * 0.04;');
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
  fol.castShadow = true; fol.receiveShadow = true; ic.castShadow = it.castShadow = true;
  M.cena.add(ic, it, fol); return ic;
}
// ---------- colinas ao longe ----------
export function colinas(M, { n = 14, raio = [140, 420], alt = [12, 45], semente = 5, cor = '#6f8f3a', nome = 'aerial_grass_rock' } = {}) {
  const r = rng(semente), mat = materialPBR(M, nome, { rep: 6, cor });
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = raio[0] + r() * (raio[1] - raio[0]), w = 60 + r() * 120;
    const g = new THREE.SphereGeometry(1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2); const m = new THREE.Mesh(g, mat);
    m.position.set(Math.cos(a) * d, -2, Math.sin(a) * d); m.scale.set(w, alt[0] + r() * (alt[1] - alt[0]), w * (0.6 + r() * 0.6)); m.receiveShadow = true; M.cena.add(m); }
}
