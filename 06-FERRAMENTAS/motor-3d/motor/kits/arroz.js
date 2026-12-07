// kits/arroz.js · v2 · 07/12/2026 · arrozal alagado: água que reflete o céu, touceiras de arroz (crescem, douram, são comidas), taipas, placas, sacos.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { materialPBR, rng, grama, GLSL_RUIDO } from '../mundo.js';
import { anima } from '../curvas.js';
const lin = h => new THREE.Color(h);
// ---------- água parada (marolinha = mapa de normal periódico, anda devagar) ----------
let NA = null;
function normalAgua(M) {
  if (NA) return NA; const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), img = c.createImageData(N, N), r = rng(5), W = [];
  while (W.length < 12) { const kx = Math.round((r() - 0.5) * 14), ky = Math.round((r() - 0.5) * 14); if (kx || ky) W.push([kx, ky, r() * 6.28, 1 / (1 + W.length * 0.35)]); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let gx = 0, gy = 0;
    for (const [kx, ky, f, a] of W) { const k = 2 * Math.PI / N, cc = Math.cos(k * (kx * x + ky * y) + f) * a; gx += cc * kx * k; gy += cc * ky * k; }
    const nx = -gx * 1.6, ny = -gy * 1.6, l = Math.hypot(nx, ny, 1), i = (y * N + x) * 4;
    img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255; }
  c.putImageData(img, 0, 0); NA = new THREE.CanvasTexture(cv); NA.wrapS = NA.wrapT = THREE.RepeatWrapping;
  M.animados.push(t => NA.offset.set(t * 0.011, t * 0.006)); return NA;
}
export function agua(M, [x0, z0, x1, z1], { y = 0.06, cor = '#353f2b', tam = 5, reflexo = 1.5 } = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.05, metalness: 0, normalMap: normalAgua(M), normalScale: new THREE.Vector2(0.3, 0.3), envMap: M.cena.environment, envMapIntensity: reflexo });
  // água de verdade: 2 camadas de marola cruzadas, barro turvo por manchas, lentilha-d'água boiando (fosca) — quebra o "plástico"
  mat.onBeforeCompile = s => { s.uniforms.uTempo = M.u.tempo;
    s.vertexShader = 'varying vec3 vMundo;\n' + s.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vMundo = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = 'varying vec3 vMundo; uniform float uTempo; float lent;\n' + GLSL_RUIDO + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 cel = floor(vMundo.xz * 7.0), fr = fract(vMundo.xz * 7.0) - 0.5 - (vec2(h2(cel + 3.1), h2(cel + 7.7)) - 0.5) * 0.5;
        lent = (1.0 - smoothstep(0.08, 0.11, length(fr) / (0.4 + h2(cel)))) * step(0.62, h2(cel * 1.37)) * smoothstep(0.45, 0.7, ruido2(vMundo.xz * 0.35 + 11.0));
        diffuseColor.rgb *= 0.75 + 0.5 * ruido2(vMundo.xz * 0.45); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.3, 0.05), lent);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor + 0.08 * ruido2(vMundo.xz * 0.9), 0.85, lent);')
      .replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replaceAll('texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0',
        '(texture2D( normalMap, vNormalMapUv ).xyz + texture2D( normalMap, mat2(0.6, 0.8, -0.8, 0.6) * vNormalMapUv * 1.73 + vec2(-uTempo * 0.017, uTempo * 0.009) ).xyz) - 1.0') + '\n normal = normalize(mix(normal, vNormal, lent));'); };
  const w = x1 - x0, d = z1 - z0, g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tam, uv.getY(i) * d / tam);
  const m = new THREE.Mesh(g, mat); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; M.cena.add(m);
  m.onBeforeRender = () => { mat.envMapIntensity = reflexo * M.cena.environmentIntensity / (M.ambBase || 1); };   // escurece junto com o céu
  return m;
}
// ---------- retalho de chão (estrada, terreiro): textura em metros, sem esticar ----------
export function retalho(M, nome, [x0, z0, x1, z1], { y = 0.012, tam = 3, cor = '#ffffff' } = {}) {
  const w = x1 - x0, d = z1 - z0, g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tam, uv.getY(i) * d / tam);
  const m = new THREE.Mesh(g, materialPBR(M, nome, { rep: 1, cor })); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; M.cena.add(m); return m;
}
// ---------- taipa (dique de barro entre os quadros alagados), com capim baixo em cima ----------
export function taipa(M, [x0, z0, x1, z1], { alt = 0.28, capim = true, semente = 1 } = {}) {
  const w = x1 - x0, d = z1 - z0, g = new THREE.BoxGeometry(w, alt, d, Math.max(1, Math.round(w)), 2, Math.max(1, Math.round(d)));
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (x0 + x1) / 2, y = p.getY(i) + alt / 2, z = p.getZ(i) + (z0 + z1) / 2;
    if (n.getY(i) > 0.5) uv.setXY(i, x / 1.6, z / 1.6); else if (Math.abs(n.getX(i)) > 0.5) uv.setXY(i, z / 1.6, y / 1.6); else uv.setXY(i, x / 1.6, y / 1.6); }
  const m = new THREE.Mesh(g, materialPBR(M, 'brown_mud_02', { rep: 1, cor: '#b39a7a' })); m.position.set((x0 + x1) / 2, alt / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; M.cena.add(m);
  if (capim) grama(M, { area: [x0 + 0.05, z0 + 0.05, x1 - 0.05, z1 - 0.05], dens: 55, alt: [0.06, 0.2], larg: 0.025, y: alt, semente, cores: ['#4a6b22', '#7a9a35', '#a6b84c'] });
  return m;
}
// ---------- touceira de arroz (lâminas finas + cachos que só aparecem quando o arroz doura) ----------
let GT = null;
function geoTouceira() {
  if (GT) return GT; const parts = [];
  const lamina = (ang, incl, alt, larg, curv, tipo, S = 5) => { const pos = [], uv = [], tp = [], idx = [];
    for (let i = 0; i <= S; i++) { const v = i / S, w = larg / 2 * (1 - Math.pow(v, 1.5)), off = incl * v + curv * v * v, yy = alt * v - (tipo ? curv * 0.9 : curv * 0.25) * v * v * v;
      pos.push(-w, yy, off, w, yy, off); uv.push(0, v, 1, v); tp.push(tipo, tipo); }
    for (let i = 0; i < S; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('aTipo', new THREE.Float32BufferAttribute(tp, 1)); g.setIndex(idx); g.rotateY(ang); return g; };
  for (let i = 0; i < 11; i++) parts.push(lamina(i * 2.39996, 0.04 + (i % 3) * 0.035, 0.82 + (i % 4) * 0.07, 0.032, 0.16 + (i % 3) * 0.09, 0));
  for (let i = 0; i < 4; i++) parts.push(lamina(i * 1.71 + 0.5, 0.03, 0.98, 0.05, 0.3, 1));
  GT = mergeGeometries(parts); const nn = []; for (let i = 0; i < GT.attributes.position.count; i++) nn.push(0, 1, 0);
  GT.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); return GT;
}
// arrozal: area [x0,z0,x1,z1] em fileiras, ou pontos [[x,z]…] · cresce/dourado/comido = número ou função do tempo
// comido: o "estrago" anda do centro [x,z] para fora (0 = intacto, 1 = tudo comido)
export function arrozal(M, { area = null, pontos = null, passo = [0.42, 0.38], y = 0.06, cresce = 0.45, dourado = 0, comido = 0, centro = null, semente = 4, escala = 1, fora = null } = {}) {
  const r = rng(semente), P = [];
  if (pontos) P.push(...pontos); else { const [x0, z0, x1, z1] = area; for (let x = x0 + passo[0] / 2; x < x1; x += passo[0]) for (let z = z0 + passo[1] / 2; z < z1; z += passo[1]) { const p = [x + (r() - 0.5) * 0.06, z + (r() - 0.5) * 0.06]; if (!fora || !fora(...p)) P.push(p); } }
  const cen = centro || (area ? [(area[0] + area[2]) / 2, (area[1] + area[3]) / 2] : P[0]); let dmax = 0.001; for (const [x, z] of P) dmax = Math.max(dmax, Math.hypot(x - cen[0], z - cen[1]));
  const g = geoTouceira().clone(), ordem = new Float32Array(P.length);
  const U = { uCresce: { value: 0 }, uDourado: { value: 0 }, uComido: { value: 0 }, uTempo: M.u.tempo,
    uV0: { value: lin('#2c5a1a') }, uV1: { value: lin('#86c04a') }, uO0: { value: lin('#8a6d22') }, uO1: { value: lin('#f0c95a') }, uS0: { value: lin('#4a3b22') }, uS1: { value: lin('#8b7546') } };
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide });
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute float aTipo; attribute float aOrdem; uniform float uTempo, uCresce, uDourado, uComido; varying float vH, vTipo, vCom;\n' + s.vertexShader
      .replace('#include <begin_vertex>', `vec3 transformed = vec3(position); float com = smoothstep(aOrdem - 0.06, aOrdem, uComido); vCom = com; vH = uv.y; vTipo = aTipo;
        transformed.y *= mix(uCresce, 0.14, com); transformed.xz *= mix(1.0, 1.0 + 1.4 * uv.y, com);
        if (aTipo > 0.5) transformed *= clamp(uDourado * 1.5 - 0.3, 0.0, 1.0) * (1.0 - com);`)
      .replace('#include <project_vertex>', `vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        float fase = mvPosition.x * 0.31 + mvPosition.z * 0.19; float vento = sin(uTempo * 1.5 + fase) * 0.6 + sin(uTempo * 3.1 + fase * 2.3) * 0.25;
        mvPosition.x += vento * 0.07 * vH * vH * (1.0 - vCom); mvPosition.z += vento * 0.03 * vH * vH * (1.0 - vCom);
        mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = 'uniform float uDourado; uniform vec3 uV0, uV1, uO0, uO1, uS0, uS1; varying float vH, vTipo, vCom;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 base = mix(mix(uV0, uV1, vH), mix(uO0, uO1, vH), uDourado); if (vTipo > 0.5) base = uO1 * mix(0.8, 1.1, vH); base = mix(base, mix(uS0, uS1, vH), vCom);
      diffuseColor.rgb *= base; diffuseColor.rgb *= mix(0.55, 1.0, vH);`); };
  const im = new THREE.InstancedMesh(g, mat, P.length), o = new THREE.Object3D(), cor = new THREE.Color();
  P.forEach(([x, z], i) => { o.position.set(x, y, z); o.rotation.set(0, r() * 6.28, 0); const s = (0.85 + r() * 0.3) * escala; o.scale.set(s, s * (0.9 + r() * 0.2), s); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, cor.setScalar(0.85 + r() * 0.25)); ordem[i] = Math.min(1, Math.hypot(x - cen[0], z - cen[1]) / dmax) * 0.9 + r() * 0.1; });
  g.setAttribute('aOrdem', new THREE.InstancedBufferAttribute(ordem, 1));   // cada arrozal tem a própria geometria (aOrdem é por instância)
  im.receiveShadow = true; im.frustumCulled = false; M.cena.add(im);
  const val = (v, t) => (typeof v === 'function' ? v(t) : v);
  M.animados.push(t => { U.uCresce.value = val(cresce, t); U.uDourado.value = val(dourado, t); U.uComido.value = val(comido, t); });
  return { mesh: im, U };
}
// ---------- placa de madeira pintada (pula do chão em "passa e volta") ----------
export async function placa(M, pos, linhas, { giro = 0, larg = 2.2, alt = 0.85, altura = 1.0, nasce = null, fundo = '#F3E2B3', tinta = '#B3261E', contorno = '#ffffff', postes = true } = {}) {
  await document.fonts.load('800 100px Montserrat');
  const W = 1024, H = Math.round(W * alt / larg), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = fundo; c.fillRect(0, 0, W, H); const r = rng(11);
  for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(120,80,40,${0.04 + r() * 0.06})`; c.lineWidth = 1 + r() * 3; const y = r() * H; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(W * 0.3, y + (r() - 0.5) * 14, W * 0.6, y + (r() - 0.5) * 14, W, y + (r() - 0.5) * 8); c.stroke(); }
  for (const yy of [H / 3, 2 * H / 3]) { c.fillStyle = 'rgba(90,55,25,.35)'; c.fillRect(0, yy - 3, W, 6); }
  c.lineWidth = 34; c.strokeStyle = '#6B4226'; c.strokeRect(17, 17, W - 34, H - 34);
  const L = Array.isArray(linhas) ? linhas : [linhas], tamBase = H / (L.length + 0.6);
  L.forEach((txt, i) => { let f = tamBase * 0.95; c.font = `800 ${f}px Montserrat`; while (c.measureText(txt).width > W * 0.84) { f *= 0.95; c.font = `800 ${f}px Montserrat`; }
    c.textAlign = 'center'; c.textBaseline = 'middle'; const y = H / 2 + (i - (L.length - 1) / 2) * tamBase; c.lineJoin = 'round';
    c.lineWidth = f * 0.16; c.strokeStyle = contorno; c.strokeText(txt, W / 2, y); c.fillStyle = Array.isArray(tinta) ? tinta[i] : tinta; c.fillText(txt, W / 2, y); });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mad = materialPBR(M, 'brown_planks_07', { rep: 1, cor: '#a07850' }), frente = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  const gr = new THREE.Group(), tabua = new THREE.Mesh(new THREE.BoxGeometry(larg, alt, 0.06), [mad, mad, mad, mad, frente, mad]);
  tabua.position.y = altura + alt / 2; tabua.castShadow = tabua.receiveShadow = true; gr.add(tabua);
  if (postes) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, altura + alt, 0.1), mad); p.position.set(s * larg * 0.38, (altura + alt) / 2, -0.07); p.castShadow = true; gr.add(p); }
  gr.position.set(...pos); gr.rotation.y = giro * Math.PI / 180; M.cena.add(gr);
  if (nasce != null) M.animados.push(t => { const k = anima(t, nasce, 0.42, 0, 1, 'passa_e_volta'); gr.scale.setScalar(Math.max(0.0001, k)); gr.visible = t >= nasce; });
  return gr;
}
// ---------- saco de arroz (estopa + carimbo) ----------
let SG = null, SM = {};
export async function saco(M, pos, { giro = 0, escala = 1, nasce = null, rotulo = 'ARROZ', sub = 'DO TONHO' } = {}) {
  await document.fonts.load('800 100px Montserrat');
  if (!SG) { const g = new THREE.SphereGeometry(0.3, 40, 24), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); y *= 1.35; if (y < -0.3) y = -0.3 - (y + 0.3) * 0.15; z *= 0.62; x *= 1 + Math.max(0, -y) * 0.25;
      if (y > 0.28) { const k = 1 - (y - 0.28) / 0.13 * 0.75; x *= k; z *= k; } p.setXYZ(i, x, y + 0.31, z); }
    g.computeVertexNormals(); SG = g; }
  const k = rotulo + sub; if (!SM[k]) { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const c = cv.getContext('2d'), r = rng(3);
    c.fillStyle = '#d9c38f'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${r() > 0.5 ? '120,95,50' : '255,245,210'},${0.08 + r() * 0.1})`; c.fillRect(r() * 1024, r() * 512, 2 + r() * 10, 1 + r() * 2); }
    c.save(); c.translate(256, 250); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#B3261E'; c.font = '800 70px Montserrat'; c.fillText(rotulo, 0, -10);
    c.font = '800 28px Montserrat'; c.fillStyle = '#2B4A8C'; c.fillText(sub, 0, 48); c.strokeStyle = '#B3261E'; c.lineWidth = 8; c.strokeRect(-150, -70, 300, 150); c.restore();
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; SM[k] = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }); }
  const m = new THREE.Mesh(SG, SM[k]); m.position.set(...pos); m.rotation.y = giro * Math.PI / 180; m.castShadow = m.receiveShadow = true; m.scale.setScalar(escala); M.cena.add(m);
  if (nasce != null) M.animados.push(t => { m.scale.setScalar(Math.max(0.0001, escala * anima(t, nasce, 0.4, 0, 1, 'passa_e_volta'))); m.visible = t >= nasce; });
  return m;
}
