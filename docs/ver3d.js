/* Visualizador 3D da dsiCam, com three.js. Abre também sem internet e com dois cliques no arquivo.
   Os modelos ficam em modelos/vN.js: cada malha guarda pontos e triângulos como diferenças de um número para o outro. */
(() => {
const T = window.THREE, tr = window.tr ?? (s => s), base = document.currentScript.src.replace(/[^/]*$/, ''), prontos = {}, espera = {};
window.dsiModelo = m => { prontos[m.v] = m; };
const carrega = v => prontos[v] ? Promise.resolve(prontos[v]) : espera[v] ??= new Promise((ok, erro) => {
  const s = document.createElement('script');
  s.src = `${base}modelos/v${v}.js`;
  s.onload = () => prontos[v] ? ok(prontos[v]) : erro(new Error('modelo vazio'));
  s.onerror = () => { delete espera[v]; s.remove(); erro(new Error('modelo não encontrado')); };
  document.head.append(s);
});
const CASCA = /^(frente|traseira|visor|painel|modulo\.(base|tampa|moldura)|flash\.(corpo|tampa)|aro_\d+|((modulo|flash)\.)?enfeite_\w+)$/;
const grupo = id => id.startsWith('flash.') ? 'flash' : id.startsWith('modulo.') ? 'impressora' : 'camera';

function malha(m, k) {
  const p = new Float32Array(m.p.length), t = new Uint32Array(m.t.length), a = [0, 0, 0];
  m.p.forEach((d, i) => { p[i] = (a[i % 3] += d) * k; });
  let n = 0; m.t.forEach((d, i) => { t[i] = n += d; });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(new T.BufferAttribute(t, 1));
  return { cheia: T.toCreasedNormals(g, 0.6), riscos: riscos(p, t) };
}

/* Linhas só nas quinas de verdade: ignora triângulos finíssimos, que criam riscos soltos */
function riscos(p, t) {
  const ids = new Map(), un = [], arestas = new Map(), pts = [];
  for (let i = 0; i < p.length / 3; i++) { const k = `${Math.round(p[i * 3] * 100)},${Math.round(p[i * 3 + 1] * 100)},${Math.round(p[i * 3 + 2] * 100)}`; if (!ids.has(k)) ids.set(k, i); un[i] = ids.get(k); }
  const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3();
  for (let i = 0; i < t.length; i += 3) {
    const v = [un[t[i]], un[t[i + 1]], un[t[i + 2]]];
    A.fromArray(p, v[0] * 3); B.fromArray(p, v[1] * 3).sub(A); C.fromArray(p, v[2] * 3).sub(A);
    const maior = Math.max(B.length(), C.length(), B.distanceTo(C)), n = B.clone().cross(C), area = n.length();
    if (area / maior < 0.08) continue;
    n.divideScalar(area);
    for (let j = 0; j < 3; j++) {
      const a = v[j], b = v[(j + 1) % 3], k = a < b ? `${a},${b}` : `${b},${a}`, o = arestas.get(k);
      if (!o) arestas.set(k, n); else if (o.dot(n) < 0.83) pts.push(p[a * 3], p[a * 3 + 1], p[a * 3 + 2], p[b * 3], p[b * 3 + 1], p[b * 3 + 2]);
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pts), 3)); return g;
}

window.ver3d = function (el, op = {}) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = T.NeutralToneMapping;
  const tela = r.domElement; tela.tabIndex = 0; tela.setAttribute('role', 'img'); el.append(tela);
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 10, 4000); cam.up.set(0, 0, 1);
  const pm = new T.PMREMGenerator(r); cena.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; cena.environmentIntensity = 0.85;
  const sol = new T.DirectionalLight(0xffffff, 1.7); cena.add(sol, sol.target);
  const mov = new T.OrbitControls(cam, tela); mov.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches; mov.dampingFactor = 0.12; mov.enableZoom = op.zoom !== false;
  if (op.zoom === false) { tela.style.touchAction = 'pan-y'; mov.enablePan = false; }
  const est = { flash: true, impressora: true, dentro: false, separar: 0, some: new Set() };
  let raiz = null, corpos = [], escolhido = null, pedido = 0, vez = 0, lado = [-0.62, -1, 0.42];

  const desenha = () => { pedido = 0; const segue = mov.update(); sol.position.copy(cam.position).add(new T.Vector3(-60, 0, 160)); sol.target.position.copy(mov.target); r.render(cena, cam); if (segue) pede(); };
  const pede = () => { if (!pedido) pedido = requestAnimationFrame(desenha); };
  mov.addEventListener('change', pede);

  function aplica() {
    for (const c of corpos) {
      c.g.visible = !est.some.has(c.id) && (c.gr === 'camera' || est[c.gr]);
      c.g.position.copy(c.foge).multiplyScalar(est.separar);
      const claro = est.dentro && c.casca;
      for (const o of c.g.children) {
        const m = o.material;
        if (o.userData.visor) continue;
        if (o.isMesh) { m.transparent = claro; m.opacity = claro ? 0.16 : 1; m.depthWrite = !claro; m.emissive.set(c === escolhido ? 0x2f8f10 : 0); m.emissiveIntensity = 0.55; m.needsUpdate = true; }
        else m.opacity = c === escolhido ? 0.9 : claro ? 0.35 : 0.24;
      }
    }
    pede();
  }
  function enquadra(d = lado) {
    lado = d;
    const cx = new T.Box3(); corpos.filter(c => c.g.visible).forEach(c => cx.expandByObject(c.g));
    if (cx.isEmpty()) return;
    const meio = cx.getCenter(new T.Vector3()), v = new T.Vector3(...d).normalize();
    cam.position.copy(meio).add(v); cam.lookAt(meio); cam.updateMatrixWorld();
    const inv = cam.matrixWorld.clone().invert(), ty = Math.tan(cam.fov * Math.PI / 360), tx = ty * cam.aspect; let longe = 0;
    for (let i = 0; i < 8; i++) {
      const q = new T.Vector3(i & 1 ? cx.max.x : cx.min.x, i & 2 ? cx.max.y : cx.min.y, i & 4 ? cx.max.z : cx.min.z).applyMatrix4(inv);
      longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
    }
    cam.position.copy(meio).addScaledVector(v, 1 + longe * 1.06); mov.target.copy(meio); mov.minDistance = 40; mov.maxDistance = longe * 4; mov.update(); pede();
  }
  function escolhe(c) { escolhido = c; aplica(); op.aoEscolher?.(c && { id: c.id, nome: c.nome }); }

  /* Põe um canvas no lugar do menu desenhado no vidro. A área acesa é a peça de 57,6 mm de largura */
  let visor = null;
  function acende(g, c) {
    const area = new T.Box3(), cx = new T.Box3();
    for (const o of g.children) if (o.isMesh) { o.geometry.computeBoundingBox(); cx.copy(o.geometry.boundingBox); if (Math.abs(cx.max.x - cx.min.x - 57.6) < 0.5) area.union(cx); }
    if (area.isEmpty()) return;
    const w = area.max.x - area.min.x, h = area.max.z - area.min.z, p = new T.PlaneGeometry(w, h);
    p.rotateX(Math.PI / 2).rotateZ(Math.PI).translate((area.min.x + area.max.x) / 2, area.max.y + 0.25, (area.min.z + area.max.z) / 2); /* virado para as costas, com o topo para cima */
    visor ??= new T.CanvasTexture(op.tela); visor.colorSpace = T.SRGBColorSpace; visor.magFilter = 1003; visor.minFilter = 1006; visor.generateMipmaps = false; /* 1003: pontos nítidos de perto; 1006: lisos de longe */
    const m = new T.Mesh(p, new T.MeshBasicMaterial({ map: visor, toneMapped: false })); m.userData = { c, visor: true }; g.add(m);
  }
  async function abre(v) {
    const minha = ++vez, m = await carrega(v);
    if (minha !== vez) return false;
    if (raiz) { cena.remove(raiz); raiz.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); }
    raiz = new T.Group(); corpos = []; escolhido = null; est.some.clear();
    const ms = m.malhas.map(x => malha(x, m.k));
    for (const b of m.corpos) {
      const g = new T.Group(), c = { id: b.id, nome: tr(b.n), gr: grupo(b.id), casca: CASCA.test(b.id), g };
      for (const [i, cor, mt] of b.f) {
        const M = new T.Matrix4().fromArray(mt); M.elements[12] = mt[12] * m.k + m.o[0]; M.elements[13] = mt[13] * m.k + m.o[1]; M.elements[14] = mt[14] * m.k + m.o[2];
        const s = new T.Mesh(ms[i].cheia.clone().applyMatrix4(M), new T.MeshStandardMaterial({ color: cor, roughness: 0.5, metalness: 0, side: T.DoubleSide }));
        s.userData.c = c;
        g.add(s, new T.LineSegments(ms[i].riscos.clone().applyMatrix4(M), new T.LineBasicMaterial({ color: 0x0b2a33, transparent: true })));
      }
      corpos.push(c); raiz.add(g);
      if (op.tela && b.id === 'vidro_tela') acende(g, c);
    }
    const tudo = new T.Box3(); corpos.filter(c => c.gr === 'camera').forEach(c => tudo.expandByObject(c.g));
    const o = tudo.getCenter(new T.Vector3());
    for (const c of corpos) {
      const d = new T.Box3().setFromObject(c.g).getCenter(new T.Vector3()).sub(o);
      c.foge = new T.Vector3(d.x * 0.15, d.y * 4.2, d.z * 0.25 + (c.gr === 'flash' ? 45 : c.gr === 'impressora' ? -60 : 0));
    }
    cena.add(raiz); tela.setAttribute('aria-label', tr(`Modelo 3D da dsiCam, versão ${v}. Arraste para girar.`));
    aplica(); enquadra(); op.aoEscolher?.(null);
    return { flash: corpos.some(c => c.gr === 'flash'), impressora: corpos.some(c => c.gr === 'impressora') };
  }

  const raio = new T.Raycaster(); let ini = null;
  tela.addEventListener('pointerdown', e => { ini = [e.clientX, e.clientY]; });
  tela.addEventListener('pointerup', e => {
    if (!op.aoEscolher || !ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 5) return;
    const b = tela.getBoundingClientRect();
    raio.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const alvo = raio.intersectObjects(corpos.filter(c => c.g.visible && !(est.dentro && c.casca)).flatMap(c => c.g.children.filter(o => o.isMesh)), false)[0];
    escolhe(alvo ? alvo.object.userData.c : null);
  });
  tela.addEventListener('keydown', e => {
    const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Escape' && op.aoEscolher) return escolhe(null);
    if (e.key === '+' || e.key === '-') { cam.position.sub(mov.target).multiplyScalar(e.key === '+' ? 0.9 : 1.1).add(mov.target); return pede(); }
    if (!s) return;
    e.preventDefault();
    const q = cam.position.clone().sub(mov.target), raioQ = q.length(), az = Math.atan2(q.y, q.x) + s[0] * 0.14, al = Math.max(-1.45, Math.min(1.45, Math.asin(q.z / raioQ) - s[1] * 0.14));
    cam.position.set(Math.cos(az) * Math.cos(al), Math.sin(az) * Math.cos(al), Math.sin(al)).multiplyScalar(raioQ).add(mov.target); pede();
  });
  let largo = 0;
  new ResizeObserver(() => {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (raiz && Math.abs(w - largo) > 40) (op.enquadra ?? enquadra)(); largo = w; pede();
  }).observe(el);

  return {
    abre, mundo: () => ({ r, cena, cam, mov, raiz, pede, tela }), /* para guia3d.js, que põe a placa detalhada na mesma cena */
    vista: enquadra, piscaTela() { if (visor && cam.position.y > mov.target.y) { visor.needsUpdate = true; pede(); } }, /* de frente a tela não aparece, então nem redesenha */
    quadroTela(t) { if (visor && op.quadro) { op.quadro(t); visor.needsUpdate = true; } }, /* no óculos a página não tem quadros próprios */
    muda(o) { const junto = 'flash' in o || 'impressora' in o; Object.assign(est, o); aplica(); if (junto || 'separar' in o) enquadra(); },
    esconde() { if (escolhido) { est.some.add(escolhido.id); escolhe(null); } },
    mostra() { est.some.clear(); escolhe(null); }, escondidas: () => est.some.size,
    estado: () => ({ ...est, some: new Set(est.some) }), corpos: () => corpos,
    pecas: () => corpos.map(c => ({ id: c.id, nome: c.nome, g: c.gr }))
  };
};
})();
