// chapado.js · v1 · 06/12/2026 · camada 2D (Canvas2D) dentro do mundo 3D: o boneco e os efeitos.
// O material desfaz a curva de tom (ACES) para o branco do boneco sair branco puro no vídeo final, como nos virais.
import * as THREE from 'three';
export const ACES_INV = /* glsl */`
vec3 acesInv(vec3 y){ y = clamp(y, 0.0, 0.985); vec3 a = 2.43*y - 2.51; vec3 b = 0.59*y - 0.03; vec3 c = 0.14*y;
  return (-b - sqrt(max(b*b - 4.0*a*c, 0.0))) / (2.0*a); }`;
export function materialChapado(tex, M) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, tinta: M.u.tinta, expo: M.u.expo, opac: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: ACES_INV + `
      uniform sampler2D map; uniform vec3 tinta; uniform float expo; uniform float opac; varying vec2 vUv;
      void main(){ vec4 t = texture2D(map, vUv); float a = t.a * opac; if (a < 0.02) discard;
        gl_FragColor = vec4(acesInv(t.rgb * tinta) / expo, a); }`,
    alphaToCoverage: true, side: THREE.DoubleSide,
  });
}
// Uma folha de papel 2D em pé no mundo, virada para a câmera (só no eixo vertical).
export class Chapado {
  constructor(M, { larg = 1024, alt = 1536, pxm = 700, pe = 1500, sombra = true, girar = 'camera' } = {}) {
    this.M = M; this.cv = document.createElement('canvas'); this.cv.width = larg; this.cv.height = alt;
    this.ctx = this.cv.getContext('2d'); this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4; this.tex.generateMipmaps = true;
    const w = larg / pxm, h = alt / pxm; this.pxm = pxm;
    const g = new THREE.PlaneGeometry(w, h); g.translate(0, (alt / 2 - (alt - pe)) / pxm, 0);  // o "pé" fica no y=0 local
    this.mesh = new THREE.Mesh(g, materialChapado(this.tex, M)); this.mesh.castShadow = sombra;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5 });
    this.girar = girar; this.chave = ''; M.cena.add(this.mesh); M.chapados.push(this);
  }
  set opac(v) { this.mesh.material.uniforms.opac.value = v; this.mesh.visible = v > 0.01; }
  vira(cam) {  // de frente para a câmera
    if (this.girar === 'deitado') { this.mesh.rotation.set(-Math.PI / 2, 0, 0); return; }
    if (this.girar !== 'camera') return; const p = this.mesh.position;
    this.mesh.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z);
  }
  redesenha(chave, fn) { if (chave === this.chave) return; this.chave = chave; const c = this.ctx;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); fn(c); this.tex.needsUpdate = true; }
}
