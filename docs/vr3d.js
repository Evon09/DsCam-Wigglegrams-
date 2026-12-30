/* Modo VR da dsiCam (WebXR), com three.js. Funciona com as mãos ou com os controles.
   Uma mão pega a câmera, ou uma peça já separada. As duas mãos puxam para separar as peças ou para aumentar.
   Os modelos estão em milímetros e com Z para cima; no óculos tudo é em metros e com Y para cima. */
(() => {
const T = window.THREE, V3 = T.Vector3, UM = new V3(1, 1, 1), CIMA = new V3(0, 1, 0);
const LETRA = '"M PLUS Rounded 1c","Nunito","Segoe UI",sans-serif';
const limita = (x, a, b) => Math.min(b, Math.max(a, x)), tr = window.tr ?? (s => s), ingles = window.lingua === 'en';
const num = (x, c = 1) => ingles ? x.toFixed(c) : x.toFixed(c).replace('.', ',');
const telefone = /Android|iPhone/.test(navigator.userAgent) && !/OculusBrowser|Quest|Pico|\bVR\b/i.test(navigator.userAgent);

async function suporte() {
  const ve = m => navigator.xr?.isSessionSupported(m).catch(() => false) ?? false;
  return telefone ? { vr: false, sala: false } : { vr: await ve('immersive-vr'), sala: await ve('immersive-ar') };
}

/* Junta as cores de uma peça numa malha só: menos trabalho para o óculos */
function junta(c) {
  const ms = c.g.children.filter(o => o.isMesh && !o.userData.visor), n = ms.reduce((s, o) => s + o.geometry.attributes.position.count, 0);
  const p = new Float32Array(n * 3), q = new Float32Array(n * 3), cor = new Float32Array(n * 3); let i = 0;
  for (const o of ms) {
    const a = o.geometry.attributes, k = o.material.color;
    p.set(a.position.array, i * 3); q.set(a.normal.array, i * 3);
    for (let j = i; j < i + a.position.count; j++) { cor[j * 3] = k.r; cor[j * 3 + 1] = k.g; cor[j * 3 + 2] = k.b; }
    i += a.position.count;
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3)); g.setAttribute('color', new T.BufferAttribute(cor, 3));
  g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

/* Letreiro que fica sempre virado para a pessoa */
function letreiro(alt) {
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), s = new T.Sprite(new T.SpriteMaterial({ depthTest: false, transparent: true, toneMapped: false }));
  let atual = null; s.renderOrder = 10; s.visible = false;
  s.escreve = t => {
    if (t === atual) return; atual = t;
    x.font = `700 56px ${LETRA}`; cv.width = Math.ceil(x.measureText(t).width) + 64; cv.height = 96;
    x.font = `700 56px ${LETRA}`; x.fillStyle = '#173540'; x.beginPath(); x.roundRect(0, 0, cv.width, 96, 40); x.fill();
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(t, 32, 51);
    s.material.map?.dispose(); s.material.map = new T.CanvasTexture(cv); s.material.map.colorSpace = T.SRGBColorSpace; s.material.needsUpdate = true;
    s.scale.set(alt * cv.width / 96, alt, 1);
  };
  return s;
}

async function entra(tipo, visor, op = {}) {
  const sala = tipo === 'sala';
  const sessao = await navigator.xr.requestSession(sala ? 'immersive-ar' : 'immersive-vr', { optionalFeatures: ['local-floor', 'hand-tracking'] });
  const lixo = [], guarda = x => (lixo.push(x), x);
  let r;
  try {
    r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.toneMapping = T.NeutralToneMapping; r.xr.enabled = true;
    const chao = !sessao.enabledFeatures || sessao.enabledFeatures.includes('local-floor');
    r.xr.setReferenceSpaceType(chao ? 'local-floor' : 'local');
    const api = monta(r, sessao, visor, sala, chao, guarda);
    sessao.addEventListener('end', () => { r.setAnimationLoop(null); lixo.forEach(x => x.dispose()); r.dispose(); op.aoSair?.(); }, { once: true });
    await r.xr.setSession(sessao); r.xr.setFoveation?.(0.4);
    return api;
  } catch (e) { sessao.end().catch(() => {}); throw e; }
}

function monta(r, sessao, visor, sala, chao, guarda) {
  const est = visor.estado(), cena = new T.Scene(), cam = new T.PerspectiveCamera(70, 1, 0.01, 40);
  est.separar = est.separar || 0; est.modo = 'separar'; est.medidas = false;
  const pm = guarda(new T.PMREMGenerator(r)); cena.environment = guarda(pm.fromScene(new T.RoomEnvironment(), 0.04)).texture; cena.environmentIntensity = 0.5;
  const sol = new T.DirectionalLight(0xffffff, 1.5); sol.position.set(-1.6, 2.6, 1.4); cena.add(sol);
  if (!sala) {
    cena.background = new T.Color(0x0c1a1f); cena.fog = new T.Fog(0x0c1a1f, 1.5, 7);
    if (chao) { const g = guarda(new T.GridHelper(16, 40, 0x2f7f95, 0x1d4a58)); cena.add(g); }
  }

  /* A câmera: "todo" anda, gira e cresce com as mãos; "base" troca milímetro por metro e Z por Y */
  const todo = new T.Group(), base = new T.Group(), mm = new T.Group(); cena.add(todo); todo.add(base); base.add(mm);
  todo.visible = false; base.scale.setScalar(0.001); base.rotation.x = -Math.PI / 2;
  const corpos = visor.corpos().map(c => {
    const geo = guarda(junta(c)), g = new T.Mesh(geo, guarda(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, side: T.DoubleSide })));
    const b = { id: c.id, nome: c.nome, gr: c.gr, casca: c.casca, foge: c.foge, g, cx: geo.boundingBox, solto: false, mao: null };
    if (c.casca) {
      b.riscos = new T.Group(); g.add(b.riscos);
      for (const l of c.g.children) if (!l.isMesh) b.riscos.add(new T.LineSegments(l.geometry, guarda(new T.LineBasicMaterial({ color: 0x9fe6f7, transparent: true, opacity: 0.55 }))));
    }
    b.vol = b.cx.getSize(new V3()).toArray().reduce((a, x) => a * Math.max(x, 0.5), 1);
    for (const o of c.g.children) if (o.userData.visor) g.add(new T.Mesh(o.geometry, guarda(new T.MeshBasicMaterial({ map: o.material.map, toneMapped: false })))); /* a tela ligada */
    g.userData.c = b; mm.add(g); return b;
  });
  const visivel = c => !est.some.has(c.id) && (c.gr === 'camera' || est[c.gr]);
  const medida = new T.Box3(), tam = new V3();
  const cotas = [0, 1, 2].map(() => {
    const g = new T.Group(), l = new T.Line(guarda(new T.BufferGeometry()), guarda(new T.LineBasicMaterial({ color: sala ? 0x173540 : 0xb5dc3a }))), t = letreiro(0.016);
    g.add(l); mm.add(g); cena.add(t); t.meio = new V3(); g.l = l; g.t = t; return g;
  });

  function aplica() {
    medida.makeEmpty();
    for (const c of corpos) {
      c.g.visible = visivel(c); if (c.g.visible) medida.union(c.cx);
      const claro = est.dentro && c.casca, m = c.g.material;
      m.transparent = claro; m.opacity = claro ? 0.16 : 1; m.depthWrite = !claro; m.needsUpdate = true;
      if (c.riscos) c.riscos.visible = claro;
    }
    medida.getSize(tam);
    const a = medida.min, b = medida.max, f = 8;
    [[[a.x, a.y - f, a.z - f], [b.x, a.y - f, a.z - f], tam.x], [[b.x + f, a.y - f, a.z], [b.x + f, a.y - f, b.z], tam.z], [[b.x + f, a.y, a.z - f], [b.x + f, b.y, a.z - f], tam.y]].forEach(([p, q, v], i) => {
      const P = new V3(...p), Q = new V3(...q), d = Q.clone().sub(P).normalize(), n = (Math.abs(d.z) > 0.5 ? new V3(1, 0, 0) : new V3(0, 0, 1)).multiplyScalar(3), k = cotas[i];
      k.l.geometry.setFromPoints([P.clone().add(n), P.clone().sub(n), P, Q, Q.clone().add(n), Q.clone().sub(n)]);
      k.t.meio.copy(P).add(Q).multiplyScalar(0.5); k.t.escreve(num(v / 10) + ' cm');
    });
    painel.suja = true;
  }

  /* Painel de botões */
  const L = 1000, A = 850, LM = 0.36, cv = document.createElement('canvas'), px = cv.getContext('2d'); cv.width = L; cv.height = A;
  const tex = guarda(new T.CanvasTexture(cv)); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  const painel = new T.Mesh(guarda(new T.PlaneGeometry(LM, LM * A / L)), guarda(new T.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, fog: false })));
  painel.visible = false; painel.suja = true; painel.sobre = null; cena.add(painel);
  const tem = g => corpos.some(c => c.gr === g);
  function botoes() {
    const linha = (y, bs) => { bs = bs.filter(Boolean); const w = (L - 80 - 20 * (bs.length - 1)) / bs.length; return bs.map(([id, t, on], i) => ({ id, t, on, x: 40 + i * (w + 20), y, w, h: 100 })); };
    return [
      ...linha(262, [tem('flash') && ['flash', 'Flash', est.flash], tem('impressora') && ['impressora', 'Impressora', est.impressora], ['dentro', 'Por dentro', est.dentro]]),
      ...linha(432, [['modo:separar', 'Separar peças', est.modo === 'separar'], ['modo:zoom', 'Mudar tamanho', est.modo === 'zoom']]),
      ...linha(576, [['junta', 'Juntar tudo'], ['real', 'Tamanho real'], ['aqui', 'Trazer aqui']]),
      ...linha(706, [['medidas', 'Medidas', est.medidas], ['sair', 'Sair']])
    ];
  }
  function pinta() {
    painel.suja = false; const s = todo.scale.x;
    px.clearRect(0, 0, L, A); px.fillStyle = '#12252c'; px.beginPath(); px.roundRect(0, 0, L, A, 56); px.fill();
    px.fillStyle = '#e6f5f9'; px.textAlign = 'left'; px.textBaseline = 'middle';
    px.font = `800 58px ${LETRA}`; px.fillText(Math.abs(s - 1) < 0.005 ? tr('Tamanho real') : s > 1 ? `${num(s)}× ${ingles ? 'real size' : 'maior que o real'}` : `${num(s * 100, 0)}% ${ingles ? 'of real size' : 'do tamanho real'}`, 40, 72);
    px.font = `500 40px ${LETRA}`; px.fillStyle = '#a3c2cb'; px.fillText(`${num(tam.x / 10)} × ${num(tam.z / 10)} × ${num(tam.y / 10)} cm${ingles ? '' : ' de verdade'}`, 40, 140);
    px.fillText(tr(solta() ? 'Pegue uma peça, ou o vazio para mover tudo' : 'Pegue a câmera com uma mão'), 40, 206);
    px.fillText(tr('Puxar com as duas mãos:'), 40, 402);
    for (const b of botoes()) {
      px.beginPath(); px.roundRect(b.x, b.y, b.w, b.h, 50); px.fillStyle = b.on ? '#b5dc3a' : b.id === painel.sobre ? '#2c5563' : '#12252c'; px.fill();
      px.lineWidth = b.id === painel.sobre ? 8 : 4; px.strokeStyle = b.on && b.id !== painel.sobre ? '#b5dc3a' : '#e6f5f9'; px.stroke();
      px.fillStyle = b.on ? '#22380a' : '#e6f5f9'; px.font = `700 42px ${LETRA}`; px.textAlign = 'center'; px.fillText(tr(b.t), b.x + b.w / 2, b.y + b.h / 2 + 3);
    }
    tex.needsUpdate = true;
  }
  const noPainel = p => { const x = (p.x / LM + 0.5) * L, y = (0.5 - p.y / (LM * A / L)) * A; return x < 0 || y < 0 || x > L || y > A ? null : botoes().find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) ?? {}; };
  function aperta(id) {
    if (!id) return;
    if (id === 'sair') return void sessao.end();
    if (id === 'junta') { est.separar = 0; for (const c of corpos) if (!c.mao) c.solto = false; }
    else if (id === 'real') cresce(1 / todo.scale.x, todo.position.clone());
    else if (id === 'aqui') poe();
    else if (id.startsWith('modo:')) est.modo = id.slice(5);
    else { est[id] = !est[id]; for (const c of corpos) if (c.mao && !visivel(c)) solta1(c.mao); }
    aplica();
  }

  const solta = () => est.separar > 0.2 || est.dentro;
  const cresce = (f, p) => { const s = limita(todo.scale.x * f, 0.3, 12); f = s / todo.scale.x; todo.scale.setScalar(s); todo.position.sub(p).multiplyScalar(f).add(p); painel.suja = true; };

  /* Põe a câmera e o painel na frente da pessoa */
  const cabeca = { p: new V3(0, 1.5, 0), q: new T.Quaternion(), ok: false };
  function poe() {
    const d = new V3(0, 0, -1).applyQuaternion(cabeca.q); d.y = 0; if (d.lengthSq() < 0.01) d.set(0, 0, -1); d.normalize();
    const lado = new V3().crossVectors(d, CIMA), ang = Math.atan2(-d.x, -d.z);
    todo.position.copy(cabeca.p).addScaledVector(d, 0.46).addScaledVector(lado, 0.06); todo.position.y -= 0.2;
    todo.quaternion.setFromAxisAngle(CIMA, ang + 0.35); todo.scale.setScalar(1);
    painel.position.copy(cabeca.p).addScaledVector(d, 0.5).addScaledVector(lado, -0.31); painel.position.y -= 0.18;
    painel.lookAt(cabeca.p); todo.visible = painel.visible = true;
    for (const m of maos.values()) if (m.pega) m.pega = null; for (const c of corpos) c.mao = null;
    painel.suja = true;
  }

  /* Mãos e controles */
  const maos = new Map(), bola = guarda(new T.SphereGeometry(1, 12, 8)), osso = guarda(new T.CylinderGeometry(1, 1, 1, 10)), cabo = guarda(new T.CapsuleGeometry(0.016, 0.07, 4, 12));
  const pele = guarda(new T.MeshStandardMaterial({ color: 0x86d4e8, roughness: 0.6 })), PAI = i => [1, 5, 10, 15, 20].includes(i) ? 0 : i - 1;
  function nova(src) {
    /* p é onde a mão pega; h é o ponto que segura, parado quando os dedos abrem */
    const m = { src, p: new V3(), h: new V3(), q: new T.Quaternion(), ro: new V3(), rd: new V3(0, 0, -1), ok: false, pega: null, alvo: null, dedo: null, dedoZ: null, juntas: [], quando: 0 };
    m.linha = new T.Line(guarda(new T.BufferGeometry().setFromPoints([new V3(), new V3(0, 0, -1)])), guarda(new T.LineBasicMaterial({ color: 0x86d4e8, transparent: true, opacity: 0.8 })));
    m.ponta = new T.Mesh(bola, guarda(new T.MeshBasicMaterial({ color: 0xb5dc3a, toneMapped: false }))); m.ponta.scale.setScalar(0.004);
    m.linha.frustumCulled = false; m.linha.visible = m.ponta.visible = false; m.nome = letreiro(0.022); m.fig = new T.Group(); cena.add(m.linha, m.ponta, m.nome, m.fig);
    if (src.hand && !sala) { m.bolas = guarda(new T.InstancedMesh(bola, pele, 25)); m.ossos = guarda(new T.InstancedMesh(osso, pele, 24)); m.bolas.frustumCulled = m.ossos.frustumCulled = false; m.fig.add(m.bolas, m.ossos); }
    else if (!src.hand && src.targetRayMode === 'tracked-pointer') { const k = new T.Mesh(cabo, pele); k.rotation.x = Math.PI / 2; m.fig.add(k); }
    maos.set(src, m); return m;
  }
  function tira(src) { const m = maos.get(src); if (!m) return; solta1(m); cena.remove(m.linha, m.ponta, m.nome, m.fig); maos.delete(src); }
  const M = new T.Matrix4(), I = new T.Matrix4(), v1 = new V3(), v2 = new V3(), q1 = new T.Quaternion();
  function le(m, frame) {
    const ref = r.xr.getReferenceSpace(), s = m.src; if (!ref) return;
    const raio = frame.getPose(s.targetRaySpace, ref), punho = s.gripSpace && frame.getPose(s.gripSpace, ref); m.ok = !!raio;
    if (raio) { m.ro.copy(raio.transform.position); m.rd.set(0, 0, -1).applyQuaternion(q1.copy(raio.transform.orientation)); }
    const c = punho ?? raio; if (c) { m.p.copy(c.transform.position); m.h.copy(m.p); m.q.copy(c.transform.orientation); }
    m.fig.visible = !!c; m.dedo = null;
    if (s.hand && frame.getJointPose) {
      let i = 0, todas = true;
      for (const j of s.hand.values()) { const o = frame.getJointPose(j, ref), k = m.juntas[i] ??= { p: new V3(), q: new T.Quaternion(), r: 0.008 }; i++; if (!o) { todas = false; continue; } k.p.copy(o.transform.position); k.q.copy(o.transform.orientation); k.r = o.radius || 0.008; }
      m.fig.visible = todas;
      if (todas && i === 25) {
        m.p.copy(m.juntas[4].p).add(m.juntas[9].p).multiplyScalar(0.5); m.h.copy(m.juntas[6].p); m.q.copy(m.juntas[0].q); m.dedo = m.juntas[9].p; m.ok = true;
        if (m.bolas) {
          m.juntas.forEach((k, n) => {
            m.bolas.setMatrixAt(n, M.compose(k.p, k.q, v1.setScalar(k.r * 0.95)));
            if (n) { const a = m.juntas[PAI(n)].p, d = v2.copy(k.p).sub(a), t = d.length() || 1e-4; m.ossos.setMatrixAt(n - 1, M.compose(v1.copy(a).add(k.p).multiplyScalar(0.5), q1.setFromUnitVectors(CIMA, d.divideScalar(t)), new V3(k.r * 0.85, t, k.r * 0.85))); }
          });
          m.bolas.instanceMatrix.needsUpdate = m.ossos.instanceMatrix.needsUpdate = true;
        }
      }
    } else if (m.fig.children.length) { m.fig.position.copy(m.p); m.fig.quaternion.copy(m.q); }
  }

  /* O que está debaixo da mão: botão do painel, peça encostada ou peça apontada */
  const raio = new T.Raycaster(), hit = [];
  function mira(m) {
    painel.updateMatrixWorld(); todo.updateMatrixWorld();
    const pegaveis = corpos.filter(c => c.g.visible && !c.mao && !(est.dentro && c.casca && !c.solto));
    let perto = null;
    for (const c of pegaveis) {
      const d = c.cx.distanceToPoint(c.g.worldToLocal(v1.copy(m.p))) * 0.001 * todo.scale.x;
      if (d < 0.012 && (!perto || c.vol < perto.vol)) perto = c;
    }
    raio.set(m.ro, m.rd); hit.length = 0;
    if (painel.visible) raio.intersectObject(painel, false, hit);
    const noP = hit[0] && noPainel(painel.worldToLocal(v1.copy(hit[0].point))), dP = noP ? hit[0].distance : Infinity;
    if (perto && !(noP && dP < 0.12)) return { c: perto, perto: true, d: 0 };
    hit.length = 0; raio.intersectObjects(pegaveis.map(c => c.g), false, hit);
    const h = hit.sort((a, b) => a.distance - b.distance)[0];
    if (noP && dP <= (h?.distance ?? Infinity)) return { botao: noP.id ?? null, painel: true, d: dP };
    return h ? { c: h.object.userData.c, d: h.distance } : null;
  }

  const matriz = m => M.compose(m.h, m.q, UM), inteiras = () => [...maos.values()].filter(m => m.pega === 'todo');
  function prende(m, o) { m.pega = o; const alvo = o === 'todo' ? todo : o.g; alvo.updateWorldMatrix(true, false); m.dif = new T.Matrix4().copy(matriz(m)).invert().multiply(alvo.matrixWorld); par = null; painel.suja = true; }
  function volta1(m) { const c = m.pega; c.mao = null; c.solto = m.antes.solto; c.g.position.copy(m.antes.p); c.g.quaternion.copy(m.antes.q); m.pega = null; }
  function agarra(m, tudo) {
    if (m.pega) return;
    const a = mira(m), agora = performance.now(); m.quando = agora;
    if (a?.painel) { if (!tudo) aperta(a.botao); return; }
    const outra = [...maos.values()].find(x => x !== m && x.pega);
    m.src.gamepad?.hapticActuators?.[0]?.pulse?.(0.4, 40);
    /* As duas mãos quase juntas: é para puxar tudo, mesmo que uma tenha encostado numa peça */
    if (outra && outra.pega !== 'todo' && (tudo || agora - outra.quando < 450)) { volta1(outra); prende(outra, 'todo'); prende(m, 'todo'); return; }
    if (outra?.pega === 'todo' || tudo || !a?.c || !(solta() || a.c.solto)) return prende(m, 'todo');
    const c = a.c; m.antes = { p: c.g.position.clone(), q: c.g.quaternion.clone(), solto: c.solto }; c.mao = m; c.solto = true; prende(m, c);
  }
  function solta1(m) {
    const o = m.pega; if (!o) return; m.pega = null; par = null;
    if (o === 'todo') { if (Math.abs(todo.scale.x - 1) < 0.08) cresce(1 / todo.scale.x, todo.position.clone()); for (const x of inteiras()) prende(x, 'todo'); }
    else {
      o.mao = null; /* perto do lugar dela, a peça encaixa sozinha */
      const casa = v1.copy(o.foge).multiplyScalar(est.separar), meio = o.cx.getCenter(new V3());
      o.g.updateMatrix(); if (v2.copy(meio).applyMatrix4(o.g.matrix).sub(casa).distanceTo(meio) * 0.001 * todo.scale.x < 0.025) o.solto = false;
    }
    painel.suja = true;
  }
  const da = e => { const m = maos.get(e.inputSource) ?? nova(e.inputSource); if (e.frame) le(m, e.frame); return m; };
  sessao.addEventListener('selectstart', e => { const m = da(e); if (m.ok) { m.tipo = 'select'; agarra(m, false); } });
  sessao.addEventListener('squeezestart', e => { const m = da(e); if (m.ok && !m.pega) { m.tipo = 'squeeze'; agarra(m, true); } });
  for (const t of ['select', 'squeeze']) sessao.addEventListener(t + 'end', e => { const m = maos.get(e.inputSource); if (m?.tipo === t) solta1(m); });
  sessao.addEventListener('inputsourceschange', e => e.removed.forEach(tira));

  /* Cada quadro */
  let par = null, antes = 0, volta = 0; const POS = new V3(), ZERO = new T.Quaternion();
  function segue(dt) {
    const duas = inteiras();
    if (duas.length >= 2) {
      const [a, b] = duas, meio = v1.copy(a.h).add(b.h).multiplyScalar(0.5), d = v2.copy(b.h).sub(a.h), t = Math.max(d.length(), 0.01); d.divideScalar(t);
      if (par) {
        q1.setFromUnitVectors(par.d, d); todo.position.sub(par.meio).applyQuaternion(q1).add(meio); todo.quaternion.premultiply(q1).normalize();
        if (est.modo === 'zoom') cresce(t / par.t, meio);
        else { est.separar = limita(est.separar + (t - par.t) / 0.32, 0, 2); if (est.separar <= 0) for (const c of corpos) if (!c.mao) c.solto = false; painel.suja = true; }
      }
      par = { meio: meio.clone(), d: d.clone(), t };
    } else if (duas.length) { M.copy(matriz(duas[0])).multiply(duas[0].dif).decompose(todo.position, todo.quaternion, v1); }
    for (const m of maos.values()) {
      const x = m.src.gamepad?.axes;
      if (x?.length >= 4) {
        if (Math.abs(x[3]) > 0.15) { est.separar = limita(est.separar - x[3] * dt * 1.2, 0, 2); painel.suja = true; }
        if (Math.abs(x[2]) > 0.15 && !duas.length) todo.quaternion.premultiply(q1.setFromAxisAngle(CIMA, x[2] * dt * 1.8));
      }
    }
    todo.updateMatrixWorld(true);
    const f = 1 - Math.exp(-dt * 12);
    for (const c of corpos) {
      if (c.mao) { I.copy(mm.matrixWorld).invert(); matriz(c.mao).multiply(c.mao.dif).premultiply(I).decompose(c.g.position, c.g.quaternion, c.g.scale); }
      else if (!c.solto) { c.g.position.lerp(POS.copy(c.foge).multiplyScalar(est.separar), f); c.g.quaternion.slerp(ZERO, f); c.g.scale.lerp(UM, f); }
    }
  }
  function mostra(m, olha) {
    if (m.pega) m.alvo = null; else if (olha) m.alvo = m.ok ? mira(m) : null;
    const a = m.alvo, c = m.pega && m.pega !== 'todo' ? m.pega : !m.pega && a?.c && (solta() || a.c.solto) ? a.c : null;
    const longe = !m.pega && m.ok && !a?.perto && (a || !m.src.hand && m.src.targetRayMode === 'tracked-pointer'), d = a?.d ?? 0.4;
    m.linha.visible = !!longe; m.ponta.visible = !!longe && !!a;
    if (longe) { m.linha.position.copy(m.ro); m.linha.quaternion.setFromUnitVectors(v1.set(0, 0, -1), m.rd); m.linha.scale.set(1, 1, d); m.ponta.position.copy(m.ro).addScaledVector(m.rd, d); }
    m.nome.visible = !!c;
    if (c) { m.nome.escreve(c.nome); c.g.updateWorldMatrix(true, false); const cx = v1.copy(c.cx.min).add(c.cx.max).multiplyScalar(0.5); c.g.localToWorld(cx); m.nome.position.copy(cx); m.nome.position.y += c.cx.getSize(v2).length() * 0.0005 * todo.scale.x + 0.02; }
    return c;
  }
  function dedo(m) { /* apertar o botão encostando o indicador */
    if (!m.dedo || !painel.visible) { m.dedoZ = null; return; }
    const p = painel.worldToLocal(v1.copy(m.dedo)), b = noPainel(p), z = p.z;
    if (b && m.dedoZ > 0.004 && z <= 0.004 && z > -0.05 && !m.pega) aperta(b.id);
    m.dedoZ = z; if (b?.id && z < 0.06 && z > -0.02) m.sobre = b.id;
  }
  r.setAnimationLoop((t, frame) => {
    if (!frame) return;
    const dt = Math.min((t - antes) / 1000 || 0.016, 0.05); antes = t; volta++; if (volta % 3 === 0) visor.quadroTela?.(t);
    const v = frame.getViewerPose(r.xr.getReferenceSpace());
    if (v) { cabeca.p.copy(v.transform.position); cabeca.q.copy(v.transform.orientation); if (!cabeca.ok) { cabeca.ok = true; poe(); aplica(); } }
    for (const s of sessao.inputSources) le(maos.get(s) ?? nova(s), frame);
    segue(dt);
    const olha = volta % 6 === 0, acesos = new Set(); let sobre = null;
    for (const m of maos.values()) { m.sobre = null; dedo(m); const c = mostra(m, olha); if (c) acesos.add(c); sobre = m.sobre ?? m.alvo?.botao ?? sobre; }
    for (const c of corpos) c.g.material.emissive.set(acesos.has(c) ? 0x1f6b12 : 0);
    if (sobre !== painel.sobre) { painel.sobre = sobre; painel.suja = true; }
    const cota = est.medidas && est.separar < 0.02;
    for (const k of cotas) { k.visible = k.t.visible = cota; if (cota) { k.t.position.copy(k.t.meio); mm.localToWorld(k.t.position); } }
    if (painel.suja && volta % 3 === 0) pinta();
    r.render(cena, cam);
  });
  return { sessao, est, todo, corpos, painel, maos, aperta, renderer: r };
}
window.vr3d = { suporte, entra };
})();
