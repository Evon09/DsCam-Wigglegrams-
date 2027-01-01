/* A placa perfurada em 3D, desenhada a partir de placa.js. Medidas em milímetros, nas mesmas coordenadas do modelo da câmera:
   x para a direita (vista de frente), y para as costas, z para cima. */
window.dsiPlaca = function (T) {
const Q = window.PLACA, { P, X, Z } = Q, YF = Q.frente, YV = Q.verso, raiz = new T.Group(), partes = {}, fios = [], nomes = {};
const V = (x, y, z) => new T.Vector3(x, y, z), mt = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o });
const M = { preto: mt(0x1a1b1e, { roughness: 0.6 }), fosco: mt(0x26272b, { roughness: 0.8 }), ouro: mt(0xe3b04b, { metalness: 0.85, roughness: 0.32 }), estanho: mt(0xc3cad0, { metalness: 0.75, roughness: 0.3 }), aco: mt(0xc9ced3, { metalness: 0.9, roughness: 0.28 }), solda: mt(0xd2d8dd, { metalness: 0.7, roughness: 0.25 }), furo: mt(0x060607, { roughness: 1 }), verde: mt(0x2f9a57, { roughness: 0.45 }), fr4: mt(0x15603d, { roughness: 0.6 }) };
const CORFIO = { D0: 0x8d5a35, D1: 0xe23b3b, D2: 0xf28a1c, D3: 0xf5d327, D4: 0x3fae4f, D5: 0x3b7de0, D6: 0x9b59d0, D7: 0xa9b0b5, XCLK: 0xf4f4f0, XCLKB: 0xf4f4f0, PCLK: 0x19c3c9, VSYNC: 0xff8ac2, HREF: 0xb7e04a, SDA: 0x4aa3ff, SCL: 0xffe45c, '3V3': 0xff6a3d, '5V': 0xe0142d, '5VE': 0xe0142d, GND: 0x17191c, PW1: 0xff9ec7, PW2: 0xffb46b, PW3: 0xffe98a, PW4: 0xa8e6a1, PW5: 0xa5c8ff, CS: 0x3fae4f, DC: 0xf28a1c, MOSI: 0x3b7de0, SCK: 0xf5d327, MISO: 0x9b59d0, SDCS: 0xa9b0b5, RST: 0xf4f4f0, CLK: 0x19c3c9, DT: 0xff8ac2, SW: 0xb7e04a, FOTO: 0xff3f7f, RXD: 0xf4f4f0, TXD: 0xb7e04a, TXDE: 0xb7e04a, FLASH: 0xc7a6ff };
const grupo = (id, nome) => { const g = new T.Group(); g.userData.id = id; raiz.add(g); nomes[id] = nome; return partes[id] = g; };
/* caixa centrada em x,z que sobe de h0 a h1 a partir da face do verso (ou da frente) */
const cx = (g, m, x, z, w, d, h0, h1, frente) => { const o = new T.Mesh(new T.BoxGeometry(w, Math.abs(h1 - h0), d), m); o.position.set(x, frente ? YF - (h0 + h1) / 2 : YV + (h0 + h1) / 2, z); g.add(o); return o; };
const muitos = (g, geo, m, pts, vira) => { if (!pts.length) return; const o = new T.InstancedMesh(geo, m, pts.length), k = new T.Matrix4(); pts.forEach((p, i) => { k.makeRotationX(vira ? Math.PI : 0); k.setPosition(p[0], p[1], p[2]); o.setMatrixAt(i, k); }); o.frustumCulled = false; g.add(o); return o; };
const tubo = (pts, r, m, n) => new T.Mesh(new T.TubeGeometry(pts.getPoint ? pts : new T.CatmullRomCurve3(pts, false, 'catmullrom', 0.12), n ?? 24, r, 7), m);
const deY = q => { q.rotation.z = Math.PI / 2; return q; };
/* figura com texto: w × d mm, desenhada como quem olha pelas costas */
function figura(g, w, d, x, z, h, desenha, o = {}) {
  const c = document.createElement('canvas'), e = o.e || 16; c.width = Math.round(w * e); c.height = Math.round(d * e); const k = c.getContext('2d'); k.scale(e, e); desenha(k, w, d);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true;
  const p = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map: t, transparent: !!o.vaza, roughness: o.r ?? 0.6, metalness: o.m ?? 0 }));
  p.matrixAutoUpdate = false; p.matrix.makeBasis(V(-1, 0, 0), V(0, 0, 1), V(0, 1, 0)).setPosition(x, YV + h, z); g.add(p); return p;
}
const letra = (k, s, x, y, t, cor, o = {}) => { k.save(); k.translate(x, y); if (o.v) k.rotate(o.v * Math.PI / 2); k.fillStyle = cor; k.font = `${o.p || 700} ${t}px ${o.mono ? 'Consolas,monospace' : '"Segoe UI",Arial,sans-serif'}`; k.textAlign = o.a || 'center'; k.textBaseline = 'middle'; k.fillText(s, 0, 0); k.restore(); };

/* ---------- placa ---------- */
{
  const g = grupo('PLACA', 'Placa perfurada'), w = Q.x1 - Q.x0, d = Q.z1 - Q.z0, f = new T.Shape(), r = 1.2, [a, b, c, e] = [Q.x0, Q.z0, Q.x1, Q.z1];
  f.moveTo(a + r, b); f.lineTo(c - r, b); f.quadraticCurveTo(c, b, c, b + r); f.lineTo(c, e - r); f.quadraticCurveTo(c, e, c - r, e); f.lineTo(a + r, e); f.quadraticCurveTo(a, e, a, e - r); f.lineTo(a, b + r); f.quadraticCurveTo(a, b, a + r, b);
  for (const [x, z] of Q.prende) { const h = new T.Path(); h.absarc(x, z, 1.75, 0, Math.PI * 2, true); f.holes.push(h); }
  const geo = new T.ExtrudeGeometry(f, { depth: YV - YF, bevelEnabled: false, curveSegments: 24 });
  geo.applyMatrix4(new T.Matrix4().makeBasis(V(1, 0, 0), V(0, 0, 1), V(0, 1, 0)).setPosition(0, YF, 0));
  { const i = geo.index; if (i) for (let j = 0; j < i.count; j += 3) { const t = i.getX(j); i.setX(j, i.getX(j + 1)); i.setX(j + 1, t); } else { for (const n of ['position']) { const q = geo.attributes[n]; for (let j = 0; j < q.count; j += 3) { const u = [q.getX(j), q.getY(j), q.getZ(j)]; q.setXYZ(j, q.getX(j + 1), q.getY(j + 1), q.getZ(j + 1)); q.setXYZ(j + 1, ...u); } } } geo.computeVertexNormals(); }
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - a) / w, (p.getZ(i) - b) / d);
  const K = 24, tela = document.createElement('canvas'); tela.width = Q.COLS * K; tela.height = Q.LINS * K; const k = tela.getContext('2d');
  k.fillStyle = '#14633e'; k.fillRect(0, 0, tela.width, tela.height);
  for (let i = 0; i < 2600; i++) { k.fillStyle = i % 2 ? '#ffffff05' : '#00000010'; k.fillRect(Math.random() * tela.width, Math.random() * tela.height, 14 * Math.random(), 1.5); }
  for (let i = 0; i < Q.COLS; i++) for (let j = 0; j < Q.LINS; j++) {
    const x = (i + 0.5) * K, y = (j + 0.5) * K; if (Q.prende.some(([u, v]) => Math.hypot(X(i + 1) - u, Z(Q.LINS - 1 - j) - v) < 2.7)) continue;
    const s = k.createLinearGradient(x - 9, y - 9, x + 9, y + 9); s.addColorStop(0, '#eceff1'); s.addColorStop(0.5, '#b9c1c6'); s.addColorStop(1, '#8f999f');
    k.fillStyle = s; k.beginPath(); k.arc(x, y, 8.8, 0, 7); k.fill(); k.fillStyle = '#0a1712'; k.beginPath(); k.arc(x, y, 4.7, 0, 7); k.fill(); k.strokeStyle = '#d9a94a'; k.lineWidth = 1; k.stroke();
  }
  const t = new T.CanvasTexture(tela); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16;
  g.add(new T.Mesh(geo, [new T.MeshStandardMaterial({ map: t, roughness: 0.42, metalness: 0.15 }), M.fr4]));
}
/* ---------- solda ---------- */
const cone = new T.LatheGeometry([[0, 1.35], [0.36, 1.3], [0.46, 0.9], [0.7, 0.4], [1.02, 0.12], [1.06, 0]].map(q => new T.Vector2(...q)).reverse(), 14);
function solda(g, l, naFrente) { muitos(g, cone, M.solda, l.map(p => [p.x, naFrente ? YF : YV, p.z]), naFrente); }
const pad = (id, f = () => true) => Q.pads.filter(p => p.peca === id && f(p));
const fino = new T.BoxGeometry(0.64, 1, 0.64);
function pinos(g, l, y0, y1, m = M.ouro) { const o = muitos(g, fino, m, l.map(p => [p.x, (y0 + y1) / 2, p.z])); const k = new T.Matrix4(); l.forEach((p, i) => { k.makeScale(1, Math.abs(y1 - y0), 1).setPosition(p.x, (y0 + y1) / 2, p.z); o.setMatrixAt(i, k); }); }

/* ---------- barra fêmea ---------- */
const boca = new T.BoxGeometry(1.15, 0.1, 1.15), miolo = new T.BoxGeometry(0.7, 0.12, 0.7);
function femea(g, l, alt, frente) {
  const xs = l.map(p => p.x), zs = l.map(p => p.z), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...zs), d = Math.max(...zs), y = frente ? YF - alt : YV + alt;
  cx(g, M.preto, (a + b) / 2, (c + d) / 2, b - a + 2.5, d - c + 2.5, 0, alt, frente);
  muitos(g, boca, M.furo, l.map(p => [p.x, y, p.z])); muitos(g, miolo, M.ouro, l.map(p => [p.x, y, p.z])); solda(g, l, !frente);
}
for (let i = 1; i <= 5; i++) femea(grupo('CAM' + i, `Barra fêmea 2 × 9 da CAM ${i}`), pad('CAM' + i, p => !String(p.nome).endsWith("'")), 8.5, true);
{ const g = grupo('ESPSOQ', 'Barras fêmea 1 × 22 do ESP32'); for (const r of [14, 4]) femea(g, pad('ESP', p => p.r === r), 8.5); }

/* ---------- ESP32-S3 ---------- */
{
  const g = grupo('ESP', 'ESP32-S3 N16R8'), x = X(26.5), z = Z(9), l = pad('ESP'), W = 63, D = 28;
  for (const r of [14, 4]) cx(g, M.preto, x, Z(r), 55.9, 2.5, 8.6, 11);
  pinos(g, l, YV + 3, YV + 13.6);
  cx(g, mt(0x111215, { roughness: 0.45 }), x, z, W, D, 11, 12.6);
  figura(g, W, D, x, z, 12.63, (k, w, d) => {
    k.fillStyle = '#121317'; k.fillRect(0, 0, w, d); const px = p => w / 2 - (p.x - x), py = p => d / 2 - (p.z - z);
    for (const p of l) { k.fillStyle = '#e3b04b'; k.beginPath(); k.arc(px(p), py(p), 0.85, 0, 7); k.fill(); letra(k, p.nome === 'G' ? 'GND' : String(p.nome), px(p), py(p) + (p.r > 9 ? 2.4 : -2.4), 1.15, '#f3f4f5', { v: 1 }); }
    letra(k, 'BOOT', 14.6, 10.3, 1.2, '#fff'); letra(k, 'RST', 14.6, 17.7, 1.2, '#fff'); letra(k, 'USB', 6.7, 1.9, 1.1, '#fff'); letra(k, 'UART', 6.7, 26.1, 1.1, '#fff');
    k.fillStyle = '#2b2d33'; for (const [a, b] of [[19, 13], [19, 15], [22, 11], [22, 17], [25, 12], [25, 16.5], [12, 14]]) { k.fillRect(a, b, 1.6, 0.8); }
  }, { r: 0.45 });
  /* módulo: antena para o lado da CAM 1 */
  const mx = x - 17.5; cx(g, mt(0x14161a), mx, z, 25.5, 18, 12.6, 13.4); cx(g, M.aco, mx + 3.2, z, 17.6, 15.8, 13.4, 15.7);
  figura(g, 17.6, 15.8, mx + 3.2, z, 15.73, (k, w, d) => { k.fillStyle = '#c4c9ce'; k.fillRect(0, 0, w, d); k.strokeStyle = '#9ba2a8'; k.lineWidth = 0.15; k.strokeRect(0.5, 0.5, w - 1, d - 1); letra(k, 'ESP32-S3', w / 2, 4.4, 2.3, '#34393e'); letra(k, 'WROOM-1  N16R8', w / 2, 7.6, 1.35, '#34393e'); letra(k, '2.4 GHz  Wi-Fi + BLE', w / 2, 10.2, 1, '#5b6268'); }, { m: 0.6, r: 0.4 });
  figura(g, 6.2, 17, mx - 9.4, z, 13.43, (k, w, d) => { k.fillStyle = '#17191d'; k.fillRect(0, 0, w, d); k.strokeStyle = '#d9a94a'; k.lineWidth = 0.55; k.beginPath(); k.moveTo(0.4, 2); for (let i = 0; i < 6; i++) { const y = 2 + i * 2.3; k.lineTo(5.6, y); k.lineTo(5.6, y + 1.15); k.lineTo(1.2, y + 1.15); k.lineTo(1.2, y + 2.3); } k.stroke(); });
  for (const s of [-7, 7]) { const u = new T.Mesh(new T.CapsuleGeometry(1.55, 5.8, 6, 14), M.aco); u.rotation.x = Math.PI / 2; const b = new T.Group(); b.add(u); b.scale.set(1, 1, 1); u.scale.set(1, 1, 1); b.position.set(x + 28.8, YV + 14.2, z + s); const q = new T.Mesh(new T.BoxGeometry(7.4, 3.1, 5.8), M.aco); b.add(q); u.visible = false; for (const t of [-2.9, 2.9]) { const e = new T.Mesh(new T.CylinderGeometry(1.55, 1.55, 7.4, 16), M.aco); e.rotation.z = Math.PI / 2; e.position.z = t; b.add(e); } const f = new T.Mesh(new T.BoxGeometry(0.1, 1.6, 6.4), M.furo); f.position.x = 3.72; b.add(f); g.add(b); }
  for (const s of [-3.2, 3.2]) { cx(g, M.aco, x + 17, z + s, 3.6, 3, 12.6, 14); cx(g, mt(0x2a2b2f), x + 17, z + s, 1.7, 1.5, 14, 14.6); }
  cx(g, mt(0xf3f5f4), x + 6.5, z - 8, 3.4, 3.4, 12.6, 14.1); cx(g, M.preto, x + 10.5, z, 4.8, 4.8, 12.6, 13.5);
}
/* ---------- MCP23017 ---------- */
{
  const l = pad('MCP'), x = X(47.5), z = Z(7.5), s = grupo('MCPSOQ', 'Soquete do MCP23017'), g = grupo('MCP', 'MCP23017');
  for (const r of [9, 6]) cx(s, M.fosco, x, Z(r), 35.6, 2.5, 0.3, 4.4); for (const c of [-16.9, 0, 16.9]) cx(s, M.fosco, x + c, z, 1.8, 5.4, 0.3, 4.4); muitos(s, boca, M.furo, l.map(p => [p.x, YV + 4.41, p.z])); muitos(s, miolo, M.ouro, l.map(p => [p.x, YV + 4.42, p.z])); solda(s, l, true);
  const c = cx(g, mt(0x202226, { roughness: 0.5 }), x, z, 35, 6.6, 4.9, 8.3); void c; muitos(g, new T.BoxGeometry(1.2, 2.8, 0.3), M.estanho, l.map(p => [p.x, YV + 5.4, p.z])); muitos(g, new T.BoxGeometry(1.2, 0.3, 1), M.estanho, l.map(p => [p.x, YV + 6.7, p.z + (p.r > 7 ? -0.45 : 0.45)]));
  figura(g, 35, 6.6, x, z, 8.33, (k, w, d) => { k.fillStyle = '#202226'; k.fillRect(0, 0, w, d); k.fillStyle = '#0b0c0e'; k.beginPath(); k.arc(w, d / 2, 1.2, 0, 7); k.fill(); k.beginPath(); k.arc(w - 1.3, 1.2, 0.45, 0, 7); k.fillStyle = '#c9ccd0'; k.fill(); letra(k, 'MCP23017', w / 2, 2.4, 2, '#d5d8db'); letra(k, 'E/SP  26 04', w / 2, 4.6, 1.3, '#aeb3b8'); });
}
/* ---------- rede de resistores ---------- */
{
  const g = grupo('RN1', 'Rede de 8 resistores de 4,7 kΩ'), l = pad('RN1'), x = X(45); cx(g, mt(0x17181b, { roughness: 0.4 }), x, Z(5), 22.6, 2.4, 0.6, 5.6); pinos(g, l, YF - 0.8, YV + 0.8, M.estanho); solda(g, l, true);
  /* rótulo na lateral de baixo e bolinha do pino 1 em cima */
  figura(g, 22.6, 2.4, x, Z(5), 5.63, (k, w, d) => { k.fillStyle = '#1b1c20'; k.fillRect(0, 0, w, d); k.fillStyle = '#fff'; k.beginPath(); k.arc(1.3, d / 2, 0.55, 0, 7); k.fill(); letra(k, 'A09-472J', w / 2 + 1, d / 2, 1.5, '#e9ebed'); });
}
/* ---------- resistores e diodo ---------- */
const PERFIL = [[0, -3.15], [0.75, -3.1], [1.15, -2.6], [1.15, -1.9], [0.92, -1.5], [0.92, 1.5], [1.15, 1.9], [1.15, 2.6], [0.75, 3.1], [0, 3.15]].map(q => new T.Vector2(...q));
const pernas = (g, a, b, h, r = 0.26) => { const m = V(a.x, YV, a.z).add(V(b.x, YV, b.z)).multiplyScalar(0.5), d = V(b.x - a.x, 0, b.z - a.z).normalize(); for (const [p, s] of [[a, 1], [b, -1]]) g.add(tubo([V(p.x, YF - 0.9, p.z), V(p.x, YV + h - 0.5, p.z), V(p.x, YV + h, p.z).addScaledVector(d, s * 0.7), m.clone().setY(YV + h).addScaledVector(d, -s * 1)], r, M.estanho, 20)); return m.setY(YV + h); };
function resistor(id, nome, faixas) {
  const g = grupo(id, nome), [a, b] = pad(id), m = pernas(g, a, b, 1.35), c = new T.Group(); c.position.copy(m); c.rotation.z = -Math.PI / 2; g.add(c);
  c.add(new T.Mesh(new T.LatheGeometry(PERFIL, 20), mt(0xd9b98a, { roughness: 0.5 })));
  [-2.25, -1.1, -0.2, 2.25].forEach((y, i) => { const o = new T.Mesh(new T.CylinderGeometry(i % 3 ? 0.95 : 1.18, i % 3 ? 0.95 : 1.18, 0.5, 20, 1, true), mt(faixas[i], i === 3 ? { metalness: 0.7, roughness: 0.35 } : {})); o.position.y = y; c.add(o); }); solda(g, [a, b], true);
}
resistor('R1', 'Resistor de 47 Ω do XCLK', [0xf2cf1d, 0x7a3fa0, 0x141414, 0xc99a2e]); resistor('R2', 'Resistor de 1 kΩ da impressora', [0x6b3d1e, 0x141414, 0xd0202a, 0xc99a2e]); resistor('R3', 'Resistor de 4,7 kΩ do flash', [0xf2cf1d, 0x7a3fa0, 0xd0202a, 0xc99a2e]);
{ const g = grupo('D1', 'Diodo 1N5817'), a = pad('D1', p => p.nome === 'A')[0], k = pad('D1', p => p.nome === 'K')[0], m = pernas(g, a, k, 1.45, 0.38), c = new T.Mesh(new T.CylinderGeometry(1.33, 1.33, 5, 24), M.preto); c.position.copy(m); c.rotation.x = Math.PI / 2; const f = new T.Mesh(new T.CylinderGeometry(1.36, 1.36, 0.9, 24, 1, true), mt(0xdfe3e6, { metalness: 0.3 })); f.position.copy(m).add(V(0, 0, 1.7)); f.rotation.x = Math.PI / 2; g.add(c, f); solda(g, [a, k], true); }
/* ---------- capacitores ---------- */
function eletro(id, nome, cor, texto) {
  const g = grupo(id, nome), o = Q.pecas.find(p => p.id === id), [a, b] = pad(id), r = o.d / 2, x0 = a.x + 2, zc = (a.z + b.z) / 2, y = YV + r;
  for (const p of [a, b]) g.add(tubo([V(p.x, YF - 0.9, p.z), V(p.x, y - 0.8, p.z), V(p.x + 0.8, y, p.z), V(x0 + 1, y, zc + Math.sign(p.z - zc) * Math.min(r * 0.5, Math.abs(p.z - zc)))], 0.3, M.estanho, 20));
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const k = c.getContext('2d'); k.fillStyle = cor; k.fillRect(0, 0, 512, 256);
  /* no cilindro: u dá a volta, v é o comprimento. A faixa clara fica do lado do GND */
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; const corpo = new T.Mesh(new T.CylinderGeometry(r, r, o.l, 40, 1, true), new T.MeshStandardMaterial({ map: tx, roughness: 0.35 }));
  k.fillStyle = '#dfe4ea'; k.fillRect(262, 0, 58, 256); k.fillStyle = '#33415c'; for (let j = 0; j < 5; j++) k.fillRect(287, 18 + j * 50, 8, 26);
  k.save(); k.translate(392, 128); k.rotate(Math.PI / 2); k.fillStyle = '#eef2f7'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = '700 44px "Segoe UI",Arial'; texto.forEach((s, i) => k.fillText(s, 0, (i - (texto.length - 1) / 2) * 50)); k.restore(); tx.needsUpdate = true;
  corpo.rotation.set(0, 0, -Math.PI / 2); const eixo = new T.Group(); eixo.position.set(x0 + o.l / 2, y, zc); eixo.rotation.x = 0; eixo.add(corpo); g.add(eixo); g.userData.eixo = eixo;
  for (const [s, m] of [[-1, M.preto], [1, M.aco]]) { const t = new T.Mesh(new T.CylinderGeometry(r * 0.96, r * 0.96, 0.3, 32), m); t.rotation.z = Math.PI / 2; t.position.set(x0 + o.l / 2 + s * (o.l / 2), y, zc); g.add(t); }
  for (const q of [0, 1]) { const v = new T.Mesh(new T.BoxGeometry(0.1, r * 1.2, 0.3), mt(0x8d959c, { metalness: 0.6 })); v.position.set(x0 + o.l + 0.17, y, zc); v.rotation.x = Math.PI / 4 + q * Math.PI / 2; g.add(v); } solda(g, [a, b], true);
}
eletro('C1', 'Capacitor de 1000 µF', '#1f3d86', ['1000µF', '10V']); eletro('C3', 'Capacitor de 100 µF', '#1d1f26', ['100µF', '10V']);
{ const g = grupo('C2', 'Capacitor de 100 nF'), [a, b] = pad('C2'), m = V(a.x, YV + 4, (a.z + b.z) / 2), d = new T.Mesh(new T.SphereGeometry(2.4, 24, 16), mt(0xd9862b, { roughness: 0.4 })); d.scale.set(0.45, 0.9, 1); d.position.copy(m); g.add(d); for (const p of [a, b]) g.add(tubo([V(p.x, YF - 0.9, p.z), V(p.x, YV + 1.2, p.z), V(p.x, YV + 3, (p.z + m.z) / 2)], 0.25, M.estanho, 14)); solda(g, [a, b], true); }
/* ---------- bornes ---------- */
for (const [id, nome] of [['J5V', 'Borne da entrada de 5 V'], ['JIMP', 'Borne da força da impressora']]) {
  const g = grupo(id, nome), l = pad(id), x = (l[0].x + l[1].x) / 2, z = l[0].z; cx(g, M.verde, x, z - 0.4, 10.1, 6.8, 0, 7); cx(g, M.verde, x, z + 0.5, 10.1, 4.6, 7, 10);
  for (const p of l) { const s = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, 0.5, 20), M.aco); s.position.set(p.x, YV + 9.95, z + 0.4); g.add(s); const f = new T.Mesh(new T.BoxGeometry(2.9, 0.1, 0.5), M.furo); f.position.set(p.x, YV + 10.2, z + 0.4); f.rotation.y = 0.5; g.add(f); cx(g, M.furo, p.x, z - 3.8, 3, 0.1, 1, 4.6); cx(g, M.aco, p.x, z - 3.79, 2.4, 0.1, 1.2, 2); }
  solda(g, l, true); figura(g, 10.1, 1.6, x, z - 2.9, 7.03, (k, w, d) => { k.fillStyle = '#2f9a57'; k.fillRect(0, 0, w, d); l.forEach(p => letra(k, p.nome, w / 2 - (p.x - x), d / 2, 1.4, '#fff')); });
}
/* ---------- barras macho deitadas ---------- */
const BARRAS = { JBOT: 'Barra do botão de foto', JENC: 'Barra do encoder', JFLA: 'Barra do flash', JSD: 'Barra do cartão', JTELA: 'Barra da tela', JDAD: 'Barra de dados da impressora' }, CABO = {};
for (const id in BARRAS) {
  const g = grupo(id, BARRAS[id]), l = pad(id), lado = Q.pecas.find(p => p.id === id).sai === 'x', dir = lado ? V(-1, 0, 0) : V(0, 0, 1), xs = l.map(p => p.x), zs = l.map(p => p.z), mx = (Math.min(...xs) + Math.max(...xs)) / 2, mz = (Math.min(...zs) + Math.max(...zs)) / 2, n = l.length * P - 0.1;
  cx(g, M.preto, mx + dir.x * 1.6, mz + dir.z * 1.6, lado ? 2.4 : n, lado ? n : 2.4, 0.1, 2.5);
  for (const p of l) { const o = V(p.x, YV + 1.3, p.z); g.add(tubo([V(p.x, YF - 0.9, p.z), V(p.x, YV + 0.7, p.z), o.clone().addScaledVector(dir, 0.6), o.clone().addScaledVector(dir, 8.6)], 0.36, M.ouro, 18)); }
  solda(g, l, true);
  /* capinhas dos cabos jumper, com a ponta de onde sai o fio */
  const c = grupo('CABO_' + id, 'Cabo ' + BARRAS[id].replace('Barra ', '')); CABO[id] = l.map(p => { const o = V(p.x, YV + 1.3, p.z).addScaledVector(dir, 10.2), b = new T.Mesh(new T.BoxGeometry(lado ? 14 : 2.45, 2.45, lado ? 2.45 : 14), M.preto); b.position.copy(o); c.add(b); return { p, ponta: o.clone().addScaledVector(dir, 7), dir }; });
}
/* ---------- cabos até os módulos, já dentro da câmera ---------- */
{
  const m = {}; const cor = r => m[r] ??= mt(CORFIO[r], { roughness: 0.4 });
  const leva = (g, a, dir, b, sobe, rede, r = 0.75) => { const s = V(...b), k = new T.CatmullRomCurve3([a, a.clone().addScaledVector(dir, 3), ...sobe.map(q => V(...q)), s], false, 'centripetal'); g.add(tubo(k, r, cor(rede), 60)); };
  CABO.JTELA.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JTELA, ponta, dir, [97, 30, 61 - i * 2.54], [[p.x + 6, 28.5 + (i % 2), 66 - i * 0.4], [91 + (i % 3) * 0.6, 27.5, 64 - i * 2.2]], p.rede));
  CABO.JSD.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JSD, ponta, dir, [16, 36.5, 41.2 + i * 2.54], [[24 - i, 28.5, 66 - i], [17, 32, 60 - i * 2]], p.rede));
  CABO.JENC.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JENC, ponta, dir, [-83 + i * 2.54, 34.4, 26], [[-93 + i * 0.7, 29, 62], [-95 + i * 0.7, 31, 40], [-88 + i * 1.6, 35, 19]], p.rede));
  CABO.JBOT.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JBOT, ponta, dir, [-79 + i * 6.5, 34.5, 66.5], [[-60 + i * 2, 28.5, 66], [-68 + i * 3, 31, 63]], p.rede));
  CABO.JFLA.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JFLA, ponta, dir, [-2.54 + i * 2.54, 34.5, 71.5], [[6 + i * 2, 28, 66], [0 + i * 2, 31, 67]], p.rede));
  CABO.JDAD.forEach(({ p, ponta, dir }, i) => leva(partes.CABO_JDAD, ponta, dir, [3.81 + i * 2.54, 33, 12.4], [[-44, 30 + i, 9 - i], [-30, 34 + i, 8 - i], [-6, 34, 13 + i]], p.rede));
  const forca = (id, alvo) => { const g = grupo('CABO_' + id, id === 'J5V' ? 'Cabo da entrada USB-C' : 'Cabo de força da impressora'); pad(id).forEach((p, i) => { const a = V(p.x, YV + 2.8, p.z - 2.5), q = alvo(i); g.add(tubo(new T.CatmullRomCurve3([a, V(p.x, YV + 3, p.z - 6.5), ...q.map(v => V(...v))], false, 'centripetal'), 1, cor(p.rede), 70)); }); };
  forca('J5V', i => [[p5(i), 31, 8.2 - i * 2.2], [-40, 33 + i * 2, 11 - i], [-80, 34 + i, 13 + i], [-88, 34 + i * 2.6, 17.4 + i]]); forca('JIMP', i => [[14 - i * 3, 31, 7.5], [2 - i * 5, 33, 15.5], [-6.35 + i * 5.08, 33, 12.4]]);
  function p5(i) { return 8 - i * 3; }
}
/* ---------- fios ---------- */
const cores = {};
for (const f of Q.fios) {
  const p = Q.rota(f).map(q => V(...q)), l = []; for (let i = 1; i < p.length; i++) if (p[i].distanceTo(p[i - 1]) < 0.05) p.splice(i--, 1);
  /* cantos arredondados */
  l.push(p[0]); for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], r = Math.min(f.trilha ? 0.5 : 1.5, a.distanceTo(b) / 2, b.distanceTo(c) / 2), u = b.clone().add(a.clone().sub(b).setLength(r)), w = b.clone().add(c.clone().sub(b).setLength(r)); for (let t = 0; t <= 1.001; t += 0.25) l.push(u.clone().lerp(b, t).lerp(b.clone().lerp(w, t), t)); } l.push(p[p.length - 1]);
  const k = new T.CurvePath(); for (let i = 1; i < l.length; i++) if (l[i].distanceTo(l[i - 1]) > 1e-4) k.add(new T.LineCurve3(l[i - 1], l[i]));
  const m = f.trilha ? mt(0xe6ebee, { roughness: 0.3, metalness: 0.55, transparent: true }) : mt(CORFIO[f.rede], { roughness: 0.38, transparent: true }), o = tubo(k, f.grosso ? 0.95 : f.trilha ? 0.6 : 0.42, m, Math.min(160, 24 + Math.round(k.getLength() * 1.1))); o.userData.fio = f; raiz.add(o); fios.push(o);
  o.userData.pontas = [f.a, f.b].map(q => { const s = new T.Mesh(cone, M.solda); s.position.set(q.x, YF, q.z); s.rotation.x = Math.PI; s.scale.setScalar(0.95); raiz.add(s); return s; });
  /* trilha: um pingo de solda em cada furo da curva */
  if (f.trilha) for (const [c, r] of f.caminho.slice(1, -1)) { const s = new T.Mesh(new T.SphereGeometry(1, 14, 10), M.solda); s.scale.set(0.95, 0.7, 0.95); s.position.set(X(c), YF - 0.1, Z(r)); raiz.add(s); o.userData.pontas.push(s); }
  /* do lado de trás, o fio da câmera é soldado junto com o pino vizinho */
  for (const q of [f.a, f.b]) if (String(q.nome).endsWith("'")) { const v = Q.pads.find(w => w.peca === q.peca && w.nome + "'" === String(q.nome)), s = new T.Mesh(new T.SphereGeometry(1, 14, 10), M.solda); s.scale.set(0.95, 0.7, 2.1); s.position.set(q.x, YV + 0.05, (q.z + v.z) / 2); raiz.add(s); o.userData.pontas.push(s); }
}
const pontes = Q.pontes.map(f => { const s = new T.Mesh(new T.SphereGeometry(1, 14, 10), M.solda), h = f.a.r === f.b.r; s.scale.set(h ? 2.1 : 0.9, 0.7, h ? 0.9 : 2.1); s.position.set((f.a.x + f.b.x) / 2, YF - 0.05, (f.a.z + f.b.z) / 2); s.userData.fio = f; raiz.add(s); return s; });
/* ---------- letras e números das fileiras, só para guiar ---------- */
const guias = new T.Group(); raiz.add(guias);
{
  const marca = (s, x, z) => { const c = document.createElement('canvas'); c.width = c.height = 96; const k = c.getContext('2d'); k.font = '700 58px "Segoe UI",Arial'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineWidth = 10; k.lineJoin = 'round'; k.strokeStyle = '#ffffffd9'; k.strokeText(s, 48, 50); k.fillStyle = '#0b2a33'; k.fillText(s, 48, 50); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const o = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })); o.scale.setScalar(4.4); o.position.set(x, (YF + YV) / 2, z); guias.add(o); };
  for (const c of [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 69]) marca(String(c), X(c), Q.z0 - 3); for (let r = 0; r < Q.LINS; r += 2) { const s = 'ABCDEFGHIJKLMNO'[r]; marca(s, Q.x0 - 3, Z(r)); marca(s, Q.x1 + 3, Z(r)); }
}
return { raiz, partes, fios, pontes, guias, nomes, COR: CORFIO };
};
