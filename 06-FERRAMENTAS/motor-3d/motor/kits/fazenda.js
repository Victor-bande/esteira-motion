// kits/fazenda.js · v1 · 06/12/2026 · peças de fazenda/horta (procedurais + texturas reais). Um kit por tema: futebol.js, cozinha.js…
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { materialPBR, rng } from '../mundo.js';
import { anima } from '../curvas.js';
let G = null;
function prepara(M) {
  if (G) return G; G = {};
  const verde = new THREE.MeshStandardMaterial({ color: '#4E8A2C', roughness: 0.75, side: THREE.DoubleSide });
  const amarelo = new THREE.MeshStandardMaterial({ color: '#F7B80C', roughness: 0.6, side: THREE.DoubleSide, emissive: '#3a2400' });
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d');
  c.fillStyle = '#3B2212'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { const r = Math.sqrt(i / 900) * 250, a = i * 2.39996;
    c.fillStyle = i % 3 ? '#5A3519' : '#7A4C22'; c.beginPath(); c.arc(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 5 + r / 60, 0, 7); c.fill(); }
  const g = c.createRadialGradient(256, 256, 20, 256, 256, 256); g.addColorStop(0, 'rgba(90,120,20,.55)'); g.addColorStop(0.25, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const miolo = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  // pétala e folha
  const sp = new THREE.Shape(); sp.moveTo(-0.028, 0); sp.quadraticCurveTo(-0.04, 0.08, 0, 0.14); sp.quadraticCurveTo(0.04, 0.08, 0.028, 0); sp.closePath();
  const pet = new THREE.ShapeGeometry(sp, 6), pets = [];
  for (let k = 0; k < 2; k++) for (let i = 0; i < 20; i++) { const p = pet.clone(), a = (i + k * 0.5) / 20 * Math.PI * 2;
    p.rotateX(-0.25 - k * 0.15); p.translate(0, 0.13, 0.005 * k); p.rotateZ(a - Math.PI / 2); p.scale(1 - k * 0.12, 1 - k * 0.12, 1); pets.push(p); }
  const sf = new THREE.Shape(); sf.moveTo(0, 0); sf.bezierCurveTo(0.13, 0.05, 0.15, 0.22, 0, 0.32); sf.bezierCurveTo(-0.15, 0.22, -0.13, 0.05, 0, 0);
  const folha = new THREE.ShapeGeometry(sf, 8); folha.rotateX(-1.1);
  G.petalas = mergeGeometries(pets); G.folha = folha; G.verde = verde; G.amarelo = amarelo; G.miolo = miolo;
  G.disco = new THREE.CylinderGeometry(0.135, 0.135, 0.05, 32); G.disco.rotateX(Math.PI / 2);
  G.calice = new THREE.SphereGeometry(0.14, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); G.calice.rotateX(-Math.PI / 2); G.calice.scale(1, 1, 0.5); G.calice.translate(0, 0, -0.02);
  return G;
}
// girassol: alt em m · olha = ponto [x,z] para onde a flor vira · nasce = [t0] (pula do chão com "passa e volta")
export function girassol(M, pos, { alt = 1.8, olha = null, giro = 0, fase = 0, nasce = null } = {}) {
  const g = prepara(M), raiz = new THREE.Group(); raiz.position.set(...pos);
  const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, alt, 7).translate(0, alt / 2, 0), g.verde); haste.castShadow = true; raiz.add(haste);
  for (const [y, a] of [[0.45, 0], [0.62, 2.4], [0.78, 4.4]]) { const f = new THREE.Mesh(g.folha, g.verde); f.position.y = alt * y; f.rotation.y = a + fase; f.scale.setScalar(1 - y * 0.35); f.castShadow = true; raiz.add(f); }
  const cab = new THREE.Group(); cab.position.y = alt; raiz.add(cab);
  const ang = olha ? Math.atan2(olha[0] - pos[0], olha[1] - pos[2]) : giro * Math.PI / 180; cab.rotation.y = ang;
  const flor = new THREE.Group(); flor.rotation.x = 0.35; flor.position.set(0, 0.03, 0.075); cab.add(flor);   // a cabeça pende à frente da haste
  for (const [geo, mat] of [[g.disco, g.miolo], [g.calice, g.verde], [g.petalas, g.amarelo]]) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; flor.add(m); }
  M.cena.add(raiz);
  M.animados.push(t => { flor.rotation.z = Math.sin(t * 1.3 + fase * 3) * 0.06; haste.rotation.z = Math.sin(t * 1.1 + fase * 3) * 0.015;
    if (nasce != null) raiz.scale.setScalar(Math.max(0.0001, anima(t, nasce, 0.42, 0, 1, 'passa_e_volta'))); });
  return raiz;
}
export function canteiro(M, [x, z], { larg = 1.3, comp = 6, alt = 0.28 } = {}) {
  const terra = new THREE.Mesh(new THREE.BoxGeometry(larg, alt, comp), materialPBR(M, 'brown_mud_02', { rep: 1.4 })); terra.position.set(x, alt / 2, z); terra.receiveShadow = true; M.cena.add(terra);
  const mad = materialPBR(M, 'brown_planks_07', { rep: 1, cor: '#c8a27a' });
  for (const [w, d, dx, dz] of [[larg + 0.12, 0.06, 0, comp / 2], [larg + 0.12, 0.06, 0, -comp / 2], [0.06, comp, larg / 2, 0], [0.06, comp, -larg / 2, 0]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, alt + 0.06, d), mad); b.position.set(x + dx, (alt + 0.06) / 2, z + dz); b.castShadow = b.receiveShadow = true; M.cena.add(b); }
  return terra;
}
let couveGeo = null, abGeo = null;
export function couve(M, pos, { escala = 1, cresce = null } = {}) {
  if (!couveGeo) { const ps = [], cor = new THREE.Color();
    for (let i = 0; i < 13; i++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.1, 0.03, 0.12, 0.17, 0, 0.22); sh.bezierCurveTo(-0.12, 0.17, -0.1, 0.03, 0, 0);
      const g = new THREE.ShapeGeometry(sh, 7), p = g.attributes.position, dentro = i < 5, inc = dentro ? 0.35 : 0.95 + (i % 3) * 0.12, cols = [];
      for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), u = y / 0.22, a = inc + u * u * (dentro ? 0.5 : 0.7);
        p.setXYZ(j, x * (1 + 0.25 * u), Math.cos(a) * y * (dentro ? 0.8 : 0.55) + 0.02, Math.sin(a) * y + Math.abs(x) * 0.35 * u);
        cor.set(dentro ? '#B5D66A' : '#5E9A35').lerp(new THREE.Color('#2F5E1E'), (1 - u) * 0.5); cols.push(cor.r, cor.g, cor.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.rotateY(i * 2.39996); g.computeVertexNormals(); ps.push(g); }
    couveGeo = mergeGeometries(ps); }
  const m = new THREE.Mesh(couveGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide })); m.position.set(...pos); m.scale.setScalar(escala); m.castShadow = m.receiveShadow = true; M.cena.add(m);
  if (cresce) M.animados.push(t => m.scale.setScalar(escala * anima(t, cresce[0], 0.4, 1, cresce[1], 'passa_e_volta')));
  return m;
}
export function abobora(M, pos, { escala = 1, nasce = null, giro = 0 } = {}) {
  if (!abGeo) { const s = new THREE.SphereGeometry(0.3, 48, 24), p = s.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const fi = Math.atan2(v.z, v.x), k = 1 - 0.08 * Math.pow(Math.abs(Math.sin(fi * 5)), 0.6); v.x *= k; v.z *= k; v.y *= 0.72; if (v.y > 0.17) v.y -= (v.y - 0.17) * 0.6; p.setXYZ(i, v.x, v.y + 0.21, v.z); }
    s.computeVertexNormals(); abGeo = s; }
  const gr = new THREE.Group(); gr.position.set(...pos); gr.rotation.y = giro;
  const m = new THREE.Mesh(abGeo, new THREE.MeshStandardMaterial({ color: '#EC7A1C', roughness: 0.5 })); m.castShadow = m.receiveShadow = true; gr.add(m);
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.12, 8), new THREE.MeshStandardMaterial({ color: '#5B6B2A', roughness: 0.8 })); cab.position.y = 0.42; cab.rotation.z = 0.3; gr.add(cab);
  gr.scale.setScalar(escala); M.cena.add(gr);
  if (nasce != null) M.animados.push(t => gr.scale.setScalar(Math.max(0.0001, escala * anima(t, nasce, 0.4, 0, 1, 'passa_e_volta'))));
  return gr;
}
export function cerca(M, de, ate, { vao = 2.4, alt = 1.15 } = {}) {
  const mad = materialPBR(M, 'brown_planks_07', { rep: 1, cor: '#b89470' }), dx = ate[0] - de[0], dz = ate[1] - de[1], L = Math.hypot(dx, dz), a = Math.atan2(dx, dz), n = Math.ceil(L / vao);
  for (let i = 0; i <= n; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, alt, 0.12), mad); p.position.set(de[0] + dx * i / n, alt / 2, de[1] + dz * i / n); p.rotation.y = a + (i % 3) * 0.05; p.castShadow = p.receiveShadow = true; M.cena.add(p); }
  for (const y of [0.42, 0.9]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, L), mad); r.position.set(de[0] + dx / 2, y, de[1] + dz / 2); r.rotation.y = a; r.castShadow = r.receiveShadow = true; M.cena.add(r); }
}
