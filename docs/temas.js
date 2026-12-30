/* dsiCam: um tema de tela para cada skin, em 160 × 128 pontos. Carregue antes de tela.js.
   Como a tela, usa só formas simples e letra de pontos, para o ESP32 conseguir desenhar igual.

   Campos de um tema (só o id, as cores e a cena são obrigatórios):
   sky, low     fundo, de cima para baixo          on      letra em cima do fundo
   bar, bar2    barras e balões                    line    contorno deles
   ink, soft    letra forte e fraca nas barras     acc     destaque
   go, goink    escolhido, e a letra dele          wave    anéis do chão
   tons         cores dos seis ícones              bloco   formato dos ícones
   forma        cantos das caixas: redondo (padrão), reto ou corte
   lente        desenho das cinco lentes ao ligar  cam     câmera desenhada em "Encaixe a impressora"
   chao: 0      sem os anéis no chão               brilho: 0  ícones sem reflexo
   cena(g, t, s)  o papel de parede; s é o tempo em segundos e fica parado para quem pede menos movimento */
(function () {
const PI2 = Math.PI * 2, sen = Math.sin, cos = Math.cos, mod = (a, n) => ((a % n) + n) % n, R = Math.round;

/* ---------- formas ---------- */
const lin = (g, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) g.rect(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w, w, c); };
const pol = (g, P, c) => {
  const ys = P.map(p => p[1]), b = Math.ceil(Math.max(...ys));
  for (let y = Math.floor(Math.min(...ys)); y < b; y++) {
    const X = [], m = y + .5;
    for (let i = 0; i < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length]; if (ay > m !== by > m) X.push(ax + (m - ay) * (bx - ax) / (by - ay)); }
    X.sort((p, q) => p - q);
    for (let i = 0; i + 1 < X.length; i += 2) { const l = R(X[i]), r = R(X[i + 1]); if (r > l) g.rect(l, y, r - l, 1, c); }
  }
};
const est = (g, x, y, a, b, n, c, rot = 0) => pol(g, Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, k = rot - Math.PI / 2 + i * Math.PI / n; return [x + r * cos(k), y + r * sen(k)]; }), c);
const bri = (g, x, y, r, c) => { x = R(x); y = R(y); r = R(r); for (let d = 0; d <= r; d++) { const w = Math.floor((1 - d / (r + .5)) ** 2 * r * .6); g.rect(x - w, y - d, 2 * w + 1, 1, c); if (d) g.rect(x - w, y + d, 2 * w + 1, 1, c); } g.rect(x - r, y, 2 * r + 1, 1, c); };
const cor = (g, x, y, r, c) => { g.disc(x - r * .48, y - r * .3, r * .56, c); g.disc(x + r * .48, y - r * .3, r * .56, c); pol(g, [[x - r * .98, y - r * .1], [x + r * .98, y - r * .1], [x, y + r]], c); };
const flor = (g, x, y, r, n, c, m, rot = 0) => { for (let i = 0; i < n; i++) { const a = rot + i * PI2 / n; g.disc(x + r * .62 * cos(a), y + r * .62 * sen(a), r * .42, c); } g.disc(x, y, r * .36, m); };
const onda = (g, y, amp, len, ph, c, h = 1, x0 = 0, x1 = 160) => { for (let x = x0; x < x1; x++) g.rect(x, y + amp * sen((x + ph) / len), 1, h, c); };
const morro = (g, y, amp, len, ph, c) => { for (let x = 0; x < 160; x++) { const a = R(y + amp * sen((x + ph) / len)); g.rect(x, a, 1, 128 - a, c); } };
const nuvem = (g, x, y, k, c) => { g.oval(x, y, 15 * k, 5 * k, c); g.disc(x - 6 * k, y - 3 * k, 5 * k, c); g.disc(x + 3 * k, y - 5 * k, 7 * k, c); };
const lua = (g, x, y, r, f, c, e) => { /* f: 0 nova, .5 cheia, 1 nova */ g.disc(x, y, r, e); for (let j = Math.ceil(-r); j < r; j++) { const v = j + .5, w = Math.sqrt(Math.max(0, r * r - v * v)), k = cos(f * PI2) * w, a = f < .5 ? k : -w, b = f < .5 ? w : -k; if (b - a >= 1) g.rect(x + a, y + j, b - a, 1, c); } };
const planeta = (g, x, y, r, c, e, a) => { g.disc(x, y, r, c); g.oval(x - r * .3, y - r * .35, r * .45, r * .3, e); for (let i = 0; i <= 60; i++) { const k = i / 60 * PI2, px = r * 1.7 * cos(k), py = r * .42 * sen(k) - px * .22; if (sen(k) > -.15 || Math.abs(px) > r) g.rect(x + px, y + py, 2, 1, a); } };
const olhinho = (g, x, y, r, a, b) => { g.disc(x, y, r, a); g.disc(x, y, r * .55, b); };
const gradeChao = (g, y, c, s, v = 6) => { for (let i = -v; i <= v; i++) lin(g, 80 + i * 7, y, 80 + i * 34, 113, c); for (let i = 0; i < 6; i++) { const k = (i + mod(s * .5, 1)) / 6; g.rect(0, y + (113 - y) * k * k, 160, 1, c); } g.rect(0, y, 160, 1, c); };
const solListrado = (g, x, y, r, a, b, vao) => { for (let j = -r; j < r; j++) { const w = Math.sqrt(Math.max(0, r * r - (j + .5) ** 2)), k = (j + r) / (2 * r); if (j > r * .05 && mod(j, 6) < 1 + k * 2.2) { if (vao) g.rect(x - w, y + j, 2 * w, 1, vao); continue; } g.rect(x - w, y + j, 2 * w, 1, k < .5 ? a : b); } };
const palmeira = (g, x, y, h, c) => { for (let i = 0; i < h; i++) g.rect(x + 5 * (i / h) ** 2, y - i, 2, 1, c); const X = x + 5, Y = y - h; for (const [a, b] of [[-14, 5], [-10, -5], [-2, -8], [10, -5], [13, 6]]) for (let i = 0; i <= 14; i++) { const t = i / 14; g.rect(X + a * t, Y + b * t + 8 * t * t - 5 * t, 2, 3 - 2 * t, c); } };

/* ---------- lentes da abertura: cada uma é g, x, y, raio, número, tema ---------- */
const LENTE = {
  escotilha: (g, x, y, r, i, t) => { g.disc(x, y, r, t.line); g.disc(x, y, r - 1, '#f4f7fa'); g.disc(x, y, r - 4, i === 2 ? t.go : '#1b4b80'); for (let k = 0; k < 6; k++) g.rect(x + (r - 2.5) * cos(k * PI2 / 6) - .5, y + (r - 2.5) * sen(k * PI2 / 6) - .5, 1, 1, '#2f6db3'); g.rect(x - 4, y - 5, 3, 2, '#ffffff'); },
  pedra: (g, x, y, r, i, t) => { g.oval(x, y + 1, r, r * .8, '#b9b4a4'); g.oval(x, y, r, r * .8, i === 2 ? t.go : i % 2 ? '#8fae97' : '#3f4542'); g.oval(x - r * .3, y - r * .3, r * .35, r * .18, '#ffffff'); },
  bolha: (g, x, y, r, i, t) => { g.disc(x, y, r, i === 2 ? t.go : '#8fd6f7'); g.disc(x + 1, y + 1, r - 2, i === 2 ? '#b8f06a' : '#d5f1fd'); g.oval(x - r * .3, y - r * .45, r * .4, r * .22, '#ffffff'); g.rect(x + r * .4, y + r * .4, 2, 2, '#ffffff'); },
  mira: (g, x, y, r, i, t) => { const c = i === 2 ? t.go : t.acc; g.ring(x, y, r - 2, r - 2, 1, c); g.disc(x, y, 3, c); for (const [a, b, w, h] of [[-r, 0, 5, 1], [r - 5, 0, 5, 1], [0, -r, 1, 5], [0, r - 5, 1, 5]]) g.rect(x + a, y + b, w, h, c); },
  sol: (g, x, y, r, i, t) => solListrado(g, x, y, r, i === 2 ? t.go : '#fff0c9', i === 2 ? t.go : '#ff7fc4', '#5b3fb8'),
  quadro: (g, x, y, r, i, t) => { r = R(r * .9); g.rect(x - r, y - r, 2 * r, 2 * r, i === 2 ? t.go : t.acc); g.rect(x - r + 2, y - r + 2, 2 * r - 4, 2 * r - 4, '#14161c'); g.rect(x - 3, y - 3, 6, 6, i === 2 ? t.go : t.acc); },
  flor: (g, x, y, r, i, t) => flor(g, x, y, r, 7, i === 2 ? '#f3e8cf' : '#f2b632', i === 2 ? t.go : '#8a4a2c'),
  estrela: (g, x, y, r, i, t) => { est(g, x, y, r + 1, r * .55, 8, i === 2 ? t.go : i % 2 ? '#35b3a9' : '#1f8f87'); g.disc(x, y, r * .35, '#e8502f'); },
  vela: (g, x, y, r, i, t) => { pol(g, [[x - r * .7, y + r], [x - r * .7, y - r * .2], [x, y - r * 1.15], [x + r * .7, y - r * .2], [x + r * .7, y + r]], i === 2 ? t.go : '#a7abb4'); pol(g, [[x - r * .5, y + r - 2], [x - r * .5, y - r * .1], [x, y - r * .8], [x + r * .5, y - r * .1], [x + r * .5, y + r - 2]], '#3b0d1d'); g.rect(x - 1, y, 3, r - 2, '#f3e6c4'); g.disc(x + .5, y - 3, 2.4, '#ffd27a'); },
  ponto: (g, x, y, r, i, t) => g.disc(x, y, r * .62, i === 2 ? t.go : t.ink),
  cavalo: (g, x, y, r, i, t) => { const c = ['#ffc21a', '#17a883', '#ff4f8f', '#2a57d6', '#ffc21a'][i]; est(g, x, y, r + 1, r * .72, 10, c); g.disc(x, y, r * .55, '#fffef6'); g.disc(x, y, r * .3, i === 2 ? t.go : '#2a57d6'); },
  coracao: (g, x, y, r, i, t) => { cor(g, x, y, r * .95, i === 2 ? t.go : '#ff4fa8'); g.rect(x - r * .55, y - r * .5, 3, 2, '#ffffff'); },
  falante: (g, x, y, r, i, t) => { g.disc(x, y, r, i === 2 ? t.go : i % 2 ? '#bdf02f' : '#ff7a1f'); g.disc(x, y, r - 3, '#0e0e11'); g.disc(x, y, r * .45, '#4a4a55'); g.disc(x, y, r * .2, '#0e0e11'); },
  lua: (g, x, y, r, i, t) => lua(g, x, y, r, .17 + i * .165, '#fff3d1', '#39447f'),
  aro: (g, x, y, r, i, t) => { for (let k = 0; k < 3; k++) g.ring(x, y, r - k * 4, r - k * 4, 1, i === 2 ? '#c79358' : t.ink); },
  gota: (g, x, y, r, i, t) => { g.disc(x, y + r * .2, r * .8, i === 2 ? t.go : '#1487d4'); pol(g, [[x - r * .6, y - r * .2], [x, y - r * 1.1], [x + r * .6, y - r * .2]], i === 2 ? t.go : '#1487d4'); g.oval(x - r * .3, y, r * .18, r * .3, '#ffffff'); },
  hexa: (g, x, y, r, i, t) => { const h = k => Array.from({ length: 6 }, (_, j) => [x + k * cos(j * PI2 / 6), y + k * sen(j * PI2 / 6)]); pol(g, h(r), i === 2 ? t.go : '#23272e'); pol(g, h(r - 3), '#e8eaed'); g.txt('0' + (i + 1), x, y - 3, '#23272e', .5); },
  neon: (g, x, y, r, i, t) => { g.ring(x, y, r + 1, r + 1, 1, '#ffffff'); g.ring(x, y, r - 1, r - 1, 2, i === 2 ? t.go : i % 2 ? '#ff71ce' : '#6f4fd0'); g.ring(x, y, r - 5, r - 5, 1, '#ffffff'); },
  barra: (g, x, y, r, i, t) => { const L = [3, 1, 2, 1, 4, 1, 2, 3]; let X = x - r; L.forEach((w, k) => { g.rect(X, y - r, w, 2 * r - 6, k === 4 && i === 2 ? t.go : t.ink); X += w + 1; }); g.txt(String(i + 1), x, y + r - 5, t.ink, .5); },
  painel: (g, x, y, r, i, t) => { g.rect(x - r, y - r, 2 * r, 2 * r, i === 2 ? t.go : '#24477f'); for (let k = 1; k < 4; k++) { g.rect(x - r + k * r / 2, y - r, 1, 2 * r, '#f6ecd6'); g.rect(x - r, y - r + k * r / 2, 2 * r, 1, '#f6ecd6'); } },
  atomo: (g, x, y, r, i, t) => { const c = i === 2 ? t.go : '#24706b'; for (const k of [0, 1.05, 2.1]) for (let j = 0; j < 36; j++) { const a = j / 36 * PI2, u = r * cos(a), v = r * .36 * sen(a); g.rect(x + u * cos(k) - v * sen(k), y + u * sen(k) + v * cos(k), 1, 1, c); } g.disc(x, y, 3, '#f3bf3c'); },
  rosa: (g, x, y, r, i, t) => { const C = ['#a51e38', '#3d64a8', '#c9a13b', '#2f7d57']; g.disc(x, y, r, '#0f0e12'); for (let k = 0; k < 8; k++) g.disc(x + r * .62 * cos(k * PI2 / 8), y + r * .62 * sen(k * PI2 / 8), r * .24, C[(k + i) % 4]); g.disc(x, y, r * .3, i === 2 ? t.go : '#e9d9a8'); },
  traco: (g, x, y, r, i, t) => g.ring(x, y, r - 2, r - 2, i === 2 ? 3 : 1, i === 2 ? t.go : t.ink),
  tudo: (g, x, y, r, i, t) => [LENTE.flor, LENTE.falante, LENTE.coracao, LENTE.estrela, LENTE.sol][i](g, x, y, r, i, t),
  brilho: (g, x, y, r, i, t) => { g.disc(x, y, r * .7, '#ffffff'); bri(g, x, y, r + 2, i === 2 ? '#ff4fa8' : '#5b7fd0'); },
  borrao: (g, x, y, r, i, t) => { const c = ['#19c8ea', '#bdf02f', '#ff2f86', '#ffffff', '#19c8ea'][i]; for (let k = 0; k < 7; k++) g.disc(x + r * .75 * cos(k * .9 + i), y + r * .75 * sen(k * .9 + i), r * (.2 + .1 * (k % 3)), c); g.disc(x, y, r * .72, c); g.disc(x, y, r * .3, '#17171b'); g.rect(x + 2, y + r * .6, 3, 8 + i % 3 * 4, c); }
};

/* ---------- os temas ---------- */
const TEMAS = [
{ id: '01', nome: 'Baleia', sky: '#cdeff2', low: '#2f6db3', on: '#ffffff', bar: '#f4f7fa', bar2: '#d5edf1', line: '#63a9c4', ink: '#17406e', soft: '#4f7ea6', acc: '#1e6ba9', go: '#ffc94d', goink: '#4a3000', wave: '#8fd3da', bloco: 'disco', lente: 'escotilha', chao: 0,
  tons: ['#2f6db3', '#e0a11c', '#3fa9b3', '#ef7d6b', '#5b86d6', '#6f8ea6'], cam: ['#2f6db3', '#63c7cf'],
  cena(g, t, s) {
    for (let i = 0; i < 5; i++) pol(g, [[12 + i * 34, 14], [22 + i * 34, 14], [6 + i * 34, 72], [-14 + i * 34, 72]], '#bce6ec');
    onda(g, 18, 2, 7, s * 9, '#ffffff', 2);
    const x = mod(s * 7, 230) - 36, y = 93 + 2 * sen(s * 1.3);
    pol(g, [[x - 20, y - 1], [x - 34, y - 12 + 2 * sen(s * 3)], [x - 27, y - 1], [x - 36, y + 7 + 2 * sen(s * 3)], [x - 18, y + 5]], '#17406e');
    g.oval(x, y, 25, 11, '#17406e'); g.oval(x + 3, y + 5, 20, 5, '#d5edf1'); g.rect(x + 14, y - 3, 2, 2, '#ffffff');
    for (let i = 0; i < 12; i++) { const k = mod(s * (5 + i % 4 * 2) + i * 37, 100), r = 1 + i % 3; g.ring(mod(i * 53 + 7, 156) + 2 * sen(s + i), 112 - k, r + 1, r + 1, 1, '#e6fafb'); }
  } },
{ id: '02', nome: 'Pedras em Equilíbrio', sky: '#f4f1e9', low: '#dcd7c7', on: '#3f4542', bar: '#faf8f3', bar2: '#e6e1d3', line: '#b9b29d', ink: '#33403a', soft: '#767b70', acc: '#4e6956', go: '#c98a5a', goink: '#2a1505', wave: '#c3bda9', bloco: 'pedra', lente: 'pedra', brilho: 0,
  tons: ['#5d7d66', '#3f4542', '#b97848', '#8a8f7a', '#6f8c96', '#8d7b6a'], cam: ['#efece3', '#8fae97'],
  cena(g, t, s) {
    for (let i = 0; i < 6; i++) g.ring(136, 106, 16 + i * 9, 8 + i * 5, 1, '#cfc9b6');
    for (let y = 22; y < 80; y += 9) onda(g, y, 1.5, 14, y * 3, '#e6e1d2');
    g.oval(136, 103, 17, 8, '#8fae97'); g.oval(137, 91, 12, 6, '#f7f5ee'); g.oval(135.5, 82, 8, 4.5, '#3f4542');
    for (let i = 0; i < 3; i++) { const k = mod(s * 6 + i * 41, 110), x = 14 + i * 13 + 6 * sen(s * .8 + i); lin(g, x, 14 + k, x + 5, 11 + k, '#7d9a84', 2); }
  } },
{ id: '03', nome: 'Bolha', sky: '#5cc3f5', low: '#e9fbff', on: '#0d4f80', bar: '#ffffff', bar2: '#d2effc', line: '#7cc6ea', ink: '#0d4f80', soft: '#4a8ab1', acc: '#106caa', go: '#8be03a', goink: '#1d3a05', wave: '#a9e07a', bloco: 'disco', lente: 'bolha',
  tons: ['#1487d4', '#5fb81e', '#22b3c9', '#ff8f3a', '#8a7be0', '#6fa6c0'], cam: ['#8fd6f7', '#76cf2a'],
  cena(g, t, s) {
    g.disc(20, 30, 9, '#ffffff'); g.ring(20, 30, 14, 14, 1, '#bfeaff');
    morro(g, 96, 7, 34, 10, '#a3e36b'); morro(g, 104, 5, 22, 60, '#76cf2a');
    for (let i = 0; i < 9; i++) { const r = 3 + i * 5 % 9, k = mod(s * (4 + i % 3 * 2) + i * 29, 120), x = mod(i * 47 + 12, 160) + 4 * sen(s * .7 + i), y = 116 - k; g.ring(x, y, r, r, 1, '#ffffff'); g.rect(x - r * .5, y - r * .5, Math.max(1, r * .4), Math.max(1, r * .3), '#ffffff'); }
    for (let i = 0; i < 14; i++) g.rect(i * 12 + 3, 108 + i % 3, 1, 3, '#d5f7b0');
  } },
{ id: '04', nome: 'Nave', sky: '#0d1118', low: '#26303d', on: '#e8eaed', bar: '#2c323b', bar2: '#1d222a', line: '#59697d', ink: '#eef1f5', soft: '#9fb0c3', acc: '#28c7e6', go: '#ff6a13', goink: '#1c0a00', wave: '#28596b', forma: 'corte', bloco: 'corte', lente: 'mira', brilho: 0, aro: '#59697d',
  tons: ['#1f7f95', '#c9510c', '#4c5f78', '#8a3f5e', '#5e7a35', '#55606e'], cam: ['#e8eaed', '#2c323b'],
  cena(g, t, s) {
    for (let i = 0; i < 26; i++) { const a = i * 2.4, k = mod(s * .35 + i * .137, 1), r = 6 + k * k * 100, l = 1 + k * 7; lin(g, 80 + r * cos(a), 62 + r * .7 * sen(a), 80 + (r + l) * cos(a), 62 + (r + l) * .7 * sen(a), k > .5 ? '#cfe9f2' : '#4f6b80'); }
    for (const [x, y, a, b] of [[5, 19, 1, 1], [154, 19, -1, 1], [5, 107, 1, -1], [154, 107, -1, -1]]) { g.rect(a > 0 ? x : x - 11, y, 12, 1, '#ff6a13'); g.rect(x, b > 0 ? y : y - 7, 1, 8, '#ff6a13'); }
    for (let i = 0; i < 9; i++) { const f = i === mod(Math.floor(s * 5), 9); g.rect(5, 34 + i * 7, f ? 7 : i % 2 ? 2 : 4, 1, f ? '#28c7e6' : '#59697d'); g.rect(f ? 148 : i % 2 ? 153 : 151, 34 + i * 7, f ? 7 : i % 2 ? 2 : 4, 1, f ? '#28c7e6' : '#59697d'); }
  } },
{ id: '05', nome: 'Pôr do Sol', sky: '#35208a', low: '#ff7fc4', on: '#fff0c9', bar: '#fff0fb', bar2: '#ecd0f7', line: '#a878de', ink: '#3b2387', soft: '#7a5cb5', acc: '#a22f7b', go: '#5fe0dc', goink: '#0f3a3d', wave: '#ffc6e6', chao: 0, bloco: 'arco', lente: 'sol',
  tons: ['#5b3fb8', '#e0559f', '#2fa5a3', '#e8883d', '#8a55d6', '#7a6fa8'], cam: ['#ff7fc4', '#5b3fb8'],
  cena(g, t, s) {
    for (let i = 0; i < 16; i++) g.rect(mod(i * 61, 160), 16 + i * 17 % 34, 1, 1, '#e9c9ff');
    solListrado(g, 80, 60, 36, '#ffe27a', '#ff9fb0'); g.rect(0, 90, 160, 24, '#4a2ba0'); gradeChao(g, 90, '#4fd3d0', s);
  } },
{ id: '06', nome: 'Cyberdeck', sky: '#14161c', low: '#14161c', on: '#f5e400', bar: '#f5e400', bar2: '#f5e400', line: '#3a3c08', ink: '#14161c', soft: '#4d4a00', acc: '#b0155a', go: '#19c9e0', goink: '#062a30', wave: '#ff2a8a', forma: 'corte', bloco: 'quadro', lente: 'quadro', brilho: 0, aro: '#f5e400', chao: 0,
  tons: ['#b8a900', '#d61f72', '#1297aa', '#3a3f4d', '#c94a12', '#5a6070'], cam: ['#f5e400', '#ff2a8a'],
  cena(g, t, s) {
    pol(g, [[0, 14], [34, 14], [0, 60]], '#f5e400'); pol(g, [[160, 113], [118, 113], [160, 66]], '#f5e400');
    for (let i = 0; i < 9; i++) { const w = 12 + mod(i * 31 + Math.floor(s * 3 + i) * 17, 40); g.rect(6, 64 + i * 5, w, 2, i % 4 === 1 ? '#ff2a8a' : '#2b303c'); }
    for (let i = 0; i < 7; i++) { const w = 10 + mod(i * 23 + Math.floor(s * 2 + i * .7) * 13, 34); g.rect(154 - w, 18 + i * 5, w, 2, i % 3 === 0 ? '#19c9e0' : '#2b303c'); }
    const y = 14 + mod(s * 24, 100); g.rect(0, y, 160, 1, '#3b4150');
    if (mod(s, 3.2) < .12) { g.rect(0, 48, 160, 3, '#ff2a8a'); g.rect(20, 82, 110, 2, '#19c9e0'); }
  } },
{ id: '07', nome: 'Canteiro', sky: '#fdf3dc', low: '#f7dfae', on: '#54331f', bar: '#fffaf0', bar2: '#f1e2c2', line: '#cf9d74', ink: '#4f3020', soft: '#8b6a50', acc: '#29703f', go: '#f2b632', goink: '#432a00', wave: '#e9c98f', chao: 0, bloco: 'flor', lente: 'flor', brilho: 0, aro: '#fffaf0',
  tons: ['#2f7d48', '#c9633a', '#d99a14', '#c65a78', '#5b8f8a', '#8a7a5c'], cam: ['#3f8f55', '#c9704a'],
  cena(g, t, s) {
    est(g, 140, 30, 13, 10, 12, '#f7cf6a', s * .15); g.disc(140, 30, 8, '#f2b632');
    for (let i = 0; i < 7; i++) { const x = 10 + i * 23.5, h = 24 + i * 7 % 13, b = 2.5 * sen(s * 1.1 + i), y = 106 - h; for (let k = 0; k < h; k++) g.rect(x + b * (k / h) ** 2, 106 - k, 2, 1, '#3f8f55'); g.oval(x - 4, 98, 4, 2, '#5fae6f'); g.oval(x + 6, 94, 4, 2, '#3f8f55'); flor(g, x + 1 + b, y, 9, 7, ['#f2b632', '#e8795a', '#fffaf0'][i % 3], ['#8a4a2c', '#f7cf6a', '#f2b632'][i % 3], s * .1); }
    g.rect(0, 104, 160, 10, '#c9704a'); g.rect(0, 104, 160, 2, '#dd8a64'); for (let i = 0; i < 14; i++) g.disc(6 + i * 12, 110, 1.6, '#f3e8cf');
  } },
{ id: '08', nome: 'Disco Voador', sky: '#0f4a4c', low: '#35b3a9', on: '#fff4d8', bar: '#f9efd6', bar2: '#ecd9ae', line: '#b98b45', ink: '#223f3d', soft: '#6f7a5e', acc: '#a9361b', go: '#f3bf3c', goink: '#432c00', wave: '#7fd6cb', bloco: 'pedra', lente: 'estrela',
  tons: ['#c9421f', '#1f8f87', '#d99a1a', '#a8486a', '#4d7fa0', '#7d7a5c'], cam: ['#35b3a9', '#f5e8c9'],
  cena(g, t, s) {
    for (let i = 0; i < 9; i++) { const x = mod(i * 43 + 9, 160), y = 18 + i * 23 % 60; if (i % 3) g.rect(x, y, 1, 1, '#f5e8c9'); else bri(g, x, y, 4 + sen(s * 2 + i), '#f3bf3c'); }
    const x = 80 + 52 * sen(s * .45), y = 32 + 3 * sen(s * 1.4);
    pol(g, [[x - 7, y + 4], [x + 7, y + 4], [x + 24, 113], [x - 24, 113]], '#6fcfb0'); g.disc(x, y - 3, 7, '#e8502f'); g.oval(x, y + 2, 21, 5, '#f5e8c9'); for (let i = -2; i < 3; i++) g.rect(x + i * 7 - 1, y + 2, 2, 2, mod(Math.floor(s * 4) + i, 3) ? '#e8502f' : '#f3bf3c');
    morro(g, 109, 3, 13, 0, '#0f4a4c');
  } },
{ id: '09', nome: 'Catedral', sky: '#17151b', low: '#5a1226', on: '#f1dfae', bar: '#2b2830', bar2: '#1d1b21', line: '#c9a13b', ink: '#f1dfae', soft: '#b9a676', acc: '#e0b84f', go: '#c9a13b', goink: '#241600', wave: '#8a2c44', forma: 'reto', chao: 0, bloco: 'arco', lente: 'vela', brilho: 0, aro: '#c9a13b',
  tons: ['#7a1730', '#46424f', '#8a6a1c', '#5a3a72', '#2f5a72', '#5c5a62'], cam: ['#26242b', '#7a1730'],
  cena(g, t, s) {
    for (let i = 0; i < 5; i++) { const x = i * 36 - 2; pol(g, [[x, 113], [x, 44], [x + 10, 22], [x + 20, 44], [x + 20, 113]], '#3a1020'); pol(g, [[x + 3, 113], [x + 3, 46], [x + 10, 29], [x + 17, 46], [x + 17, 113]], i % 2 ? '#7a1730' : '#8a5a1c'); g.rect(x + 9, 30, 2, 83, '#3a1020'); g.rect(x + 3, 62, 14, 1, '#3a1020'); g.rect(x + 3, 84, 14, 1, '#3a1020'); }
    for (const x of [6, 24, 136, 152]) { const h = 10 + x % 7; g.rect(x - 1, 113 - h, 4, h, '#efe2c0'); const f = sen(s * 7 + x) * .7; g.oval(x + 1 + f * .5, 109 - h, 2, 4 + f, '#ffb347'); g.rect(x + .5, 109 - h, 1, 3, '#fff3c9'); }
  } },
{ id: '10', nome: 'Dominó', sky: '#f6f6f4', low: '#f6f6f4', on: '#3d3b38', bar: '#ffffff', bar2: '#ffffff', line: '#c9c6bf', ink: '#33312e', soft: '#8b8880', acc: '#c93a18', go: '#ff5a36', goink: '#2a0800', wave: '#dedbd4', chao: 0, bloco: 'quadro', lente: 'ponto', brilho: 0, aro: '#ffffff',
  tons: ['#33312e', '#6f6c66', '#33312e', '#6f6c66', '#33312e', '#6f6c66'], cam: ['#f6f6f4', '#d9d6cf'],
  cena(g, t, s) {
    g.rect(0, 14, 160, 50, '#ffffff'); g.rect(0, 64, 160, 49, '#e9e7e1'); g.rect(0, 63, 160, 1, '#c9c6bf');
    const n = mod(Math.floor(s / 2), 4), p = (x, y, c) => g.disc(x, y, 6, c); [[14, 26], [14, 51], [146, 26], [146, 51]].forEach(([x, y], i) => p(x, y, i === n ? '#ff5a36' : '#d9d6cf')); [[14, 78], [146, 100], [14, 100], [146, 78]].forEach(([x, y]) => p(x, y, '#cfccc4'));
  } },
{ id: '11', nome: 'Carrossel', sky: '#ff6fa3', low: '#ffc21a', on: '#3a1450', bar: '#fffef6', bar2: '#ffeec0', line: '#e0407c', ink: '#26348f', soft: '#7a5f9a', acc: '#c42766', go: '#ffc21a', goink: '#432600', wave: '#fffef6', bloco: 'selo', lente: 'cavalo',
  tons: ['#2a57d6', '#e8397c', '#128a6b', '#e08a00', '#8a3fd0', '#5570b0'], cam: ['#ff4f8f', '#2a57d6'],
  cena(g, t, s) {
    for (let i = 0; i < 12; i++) { const a = i * PI2 / 12 + s * .12, b = a + PI2 / 24; pol(g, [[80, 64], [80 + 130 * cos(a), 64 + 130 * sen(a)], [80 + 130 * cos(b), 64 + 130 * sen(b)]], '#ffa1c4'); }
    for (let i = 0; i < 10; i++) { const c = i % 2 ? '#fffef6' : '#2a57d6'; g.rect(i * 16, 14, 16, 5, c); g.disc(i * 16 + 8, 19, 8, c); }
    for (let i = 0; i < 14; i++) g.disc(6 + i * 11.4, 109, 2.4, mod(Math.floor(s * 3) + i, 3) ? '#fffef6' : '#e8397c');
    for (const [x, y] of [[12, 46], [148, 52], [16, 88], [146, 92]]) est(g, x, y + 3 * sen(s * 1.6 + x), 7, 3, 5, '#17a883', s * .4);
  } },
{ id: '12', nome: 'Borboleta', sky: '#eef7fd', low: '#a9d9f2', on: '#8a1f58', bar: '#ffffff', bar2: '#dcecf6', line: '#9fb6cf', ink: '#444970', soft: '#7a83a4', acc: '#bc2976', go: '#c6f03c', goink: '#2a3a00', wave: '#ffffff', bloco: 'coracao', lente: 'coracao',
  tons: ['#ff4fa8', '#5aa9d6', '#9a7be0', '#ff7a8f', '#5fbf9a', '#8c97ae'], cam: ['#c9ced6', '#9fd8f2'],
  cena(g, t, s) {
    for (let i = 0; i < 8; i++) bri(g, mod(i * 47 + 20, 156), 22 + i * 31 % 82, 3 + 2 * sen(s * 2.2 + i * 1.7), '#ffffff');
    for (const [x0, y0, k, c, e] of [[24, 84, 1, '#ff8cc8', '#ff4fa8'], [138, 40, .8, '#ffffff', '#9a7be0'], [140, 96, .6, '#d9f77a', '#8fb81a']]) { const x = x0 + 6 * sen(s * .7 + x0), y = y0 + 5 * sen(s * 1.1 + y0), f = .45 + .55 * Math.abs(cos(s * 3.4 + x0)); for (const d of [-1, 1]) { g.oval(x + d * 8 * k * f, y - 5 * k, 7 * k * f, 7 * k, e); g.oval(x + d * 8 * k * f, y - 5 * k, 5 * k * f, 5 * k, c); g.oval(x + d * 6 * k * f, y + 6 * k, 5 * k * f, 5 * k, e); g.oval(x + d * 6 * k * f, y + 6 * k, 3 * k * f, 3 * k, c); } g.rect(x - 1, y - 7 * k, 2, 16 * k, '#4a4f7a'); }
  } },
{ id: '13', nome: 'Boombox', sky: '#1b1b20', low: '#33333d', on: '#bdf02f', bar: '#ff7a1f', bar2: '#f56a0a', line: '#a34300', ink: '#08080a', soft: '#5c2a06', acc: '#580c2e', go: '#bdf02f', goink: '#1f2a00', wave: '#ff2f86', chao: 0, bloco: 'quadro', lente: 'falante', brilho: 0, aro: '#fffef6', forma: 'reto', pt: '#bdf02f',
  tons: ['#ff2f86', '#7da80c', '#e8640c', '#7a4fe0', '#1595ad', '#5b5b68'], cam: ['#ff7a1f', '#1b1b20'],
  cena(g, t, s) {
    for (const x of [20, 140]) { const p = 1 + .8 * Math.abs(sen(s * 4)); g.disc(x, 60, 19, '#ff7a1f'); g.disc(x, 60, 16, '#0e0e11'); g.disc(x, 60, 9 + p, '#4a4a55'); g.disc(x, 60, 4 + p, '#bdf02f'); }
    for (let i = 0; i < 20; i++) { const n = 1 + Math.floor(4 * Math.abs(sen(s * (2 + i % 5 * .5) + i * 1.3)) + 1.5 * Math.abs(sen(s * 5 + i))); for (let k = 0; k < n; k++) g.rect(i * 8 + 1, 109 - k * 4, 6, 3, k > 3 ? '#ff2f86' : k > 2 ? '#ff7a1f' : '#bdf02f'); }
  } },
{ id: '14', nome: 'Fases da Lua', sky: '#0f1636', low: '#33407f', on: '#fff3d1', bar: '#232c5c', bar2: '#182047', line: '#d9b25a', ink: '#fff3d1', soft: '#b8b3c9', acc: '#f0cd7a', go: '#d9b25a', goink: '#2a1c00', wave: '#5a68ab', bloco: 'disco', lente: 'lua', aro: '#fff3d1', brilho: 0,
  tons: ['#a3782a', '#4a5aa6', '#6f57a8', '#a8506f', '#3f7f96', '#5d668f'], cam: ['#232c5c', '#d9b25a'],
  cena(g, t, s) {
    for (let i = 0; i < 34; i++) if (sen(s * 1.5 + i * 2.1) > -.6) g.rect(mod(i * 59 + 5, 160), 16 + i * 37 % 84, 1, 1, i % 4 ? '#aeb8e6' : '#fff3d1');
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i * .14); lua(g, 80 + 72 * cos(a), 100 + 74 * sen(a), 6, .07 + i * .143, '#fff3d1', '#26305f'); }
    morro(g, 107, 4, 21, 14, '#1a2350'); const k = mod(s / 6, 1); if (k < .12) lin(g, 20 + k * 500, 20 + k * 180, 30 + k * 500, 23.6 + k * 180, '#ffffff');
  } },
{ id: '15', nome: 'Jardim de Areia', sky: '#f3f1ea', low: '#f3f1ea', on: '#3d423f', bar: '#fbfaf6', bar2: '#e4e8de', line: '#a9b8a6', ink: '#3d423f', soft: '#778479', acc: '#4c6e56', go: '#8fae97', goink: '#142218', wave: '#d5d0bf', chao: 0, bloco: 'seixo', lente: 'aro', brilho: 0,
  tons: ['#557a60', '#3d423f', '#a8743c', '#7a8a55', '#5c7f8c', '#85806f'], cam: ['#f3f1ea', '#8fae97'],
  cena(g, t, s) {
    for (let y = 18; y < 114; y += 5) for (let x = 0; x < 160; x++) { const d = Math.hypot(x - 36, (y - 82) * 1.3), e = d < 34 ? 0 : 1.6 * sen(x / 17 + y * .06); if (d >= 34) g.rect(x, y + e, 1, 1, '#d5d0bf'); }
    for (let r = 14; r < 34; r += 5) g.ring(36, 82, r, r / 1.3, 1, '#cbc5b2'); g.oval(36, 82, 10, 6.5, '#8f958c'); g.oval(34, 80, 6, 3, '#b3b8ae');
    for (const [x, h] of [[143, 100], [151, 86]]) for (let k = 0; k < h; k += 14) { g.rect(x + sen(s * .6) * (1 - k / h), 14 + k, 5, 13, '#8fae97'); g.rect(x + sen(s * .6) * (1 - k / h), 14 + k, 1, 13, '#b9cdbd'); }
    for (const [x, y] of [[134, 30], [139, 50]]) { const b = 1.5 * sen(s * .9 + x); pol(g, [[x + 9, y], [x - 4, y + 4 + b], [x - 10, y + 10 + b], [x + 2, y + 6]], '#557a60'); }
  } },
{ id: '16', nome: 'Céu Azul', sky: '#2ba6e0', low: '#d9f4fd', on: '#0b4f84', bar: '#f4fcff', bar2: '#c9ecfa', line: '#63bce3', ink: '#0b4d81', soft: '#4a86ab', acc: '#0f6aa6', go: '#7ed321', goink: '#16300a', wave: '#ffffff', chao: 0, bloco: 'gota', lente: 'gota',
  tons: ['#1487d4', '#4fa012', '#2aa9b8', '#f08a2a', '#5f7fd6', '#7f9fb3'], cam: ['#bfe9fb', '#1487d4'],
  cena(g, t, s) {
    ['#ff8f8f', '#ffd36b', '#a8e86b', '#8fd6ff'].forEach((c, i) => g.ring(118, 104, 66 - i * 3, 66 - i * 3, 3, c));
    for (const [x, y, k, v] of [[10, 34, 1, 3], [90, 26, .7, 5], [150, 52, 1.1, 2]]) nuvem(g, mod(x + s * v, 200) - 20, y, k, '#ffffff');
    morro(g, 92, 9, 30, 0, '#7ed321'); morro(g, 102, 6, 24, 70, '#2f9e3a'); for (let i = 0; i < 8; i++) { const x = i * 21 + 6; g.rect(x, 109, 2, 2, '#ffffff'); g.rect(x + 2, 111, 1, 1, '#ffe27a'); }
  } },
{ id: '17', nome: 'Painel 05', sky: '#e8eaed', low: '#d3d7dd', on: '#23272e', bar: '#23272e', bar2: '#14171c', line: '#6d7784', ink: '#eef1f5', soft: '#a3adba', acc: '#37d8f0', go: '#ff6a13', goink: '#1c0a00', wave: '#b9c0ca', forma: 'corte', chao: 0, bloco: 'hexa', lente: 'hexa', brilho: 0, aro: '#23272e', pt: '#ff6a13',
  tons: ['#ff6a13', '#23272e', '#12889c', '#5f6a78', '#c9480a', '#7d8794'], cam: ['#e8eaed', '#23272e'],
  cena(g, t, s) {
    g.txt('0', 24, 44, '#c3c9d1', .5, 7); g.txt('5', 136, 44, '#c3c9d1', .5, 7);
    for (const y of [32, 102]) g.rect(0, y, 160, 1, '#aab2bd'); for (const x of [46, 113]) g.rect(x, 14, 1, 99, '#aab2bd'); lin(g, 46, 102, 36, 112, '#aab2bd'); lin(g, 113, 32, 131, 14, '#aab2bd');
    pol(g, [[4, 105], [34, 105], [28, 111], [4, 111]], '#ff6a13'); for (let i = 0; i < 6; i++) g.rect(120 + i * 6, 106, 4, 4, i === mod(Math.floor(s * 4), 6) ? '#1ec4dd' : '#8f97a3');
    g.rect(mod(s * 40, 200) - 40, 32, 30, 1, '#ff6a13');
  } },
{ id: '18', nome: 'Neon', sky: '#58d8d3', low: '#ffb0de', on: '#3a1f7a', bar: '#fff1fa', bar2: '#ead6ff', line: '#c07ae0', ink: '#3a1f7a', soft: '#8765b5', acc: '#ab2582', go: '#ffe066', goink: '#3f2f00', wave: '#ffffff', chao: 0, bloco: 'seixo', lente: 'neon', aro: '#ff71ce',
  tons: ['#6f4fd0', '#e8499f', '#22a7a2', '#f0883a', '#a45ae0', '#8d7fb8'], cam: ['#c5a8ff', '#ff9fd6'],
  cena(g, t, s) {
    g.disc(122, 44, 20, '#ffe066'); for (let i = 0; i < 4; i++) g.rect(100, 46 + i * 5, 44, 1 + i * .7, '#a4c8d8');
    for (let r = 0; r < 4; r++) { const y0 = 92 + r * r * 1.7 + r * 1.2, y1 = 92 + (r + 1) ** 2 * 1.7 + (r + 1) * 1.2, w = 9 + r * 4; for (let i = -14; i < 14; i++) g.rect(80 + i * w, y0, w, y1 - y0 + 1, (i + r) % 2 ? '#ffffff' : '#6f4fd0'); }
    g.rect(8, 44, 20, 4, '#ffffff'); g.rect(10, 48, 16, 3, '#e6d6ff'); for (let i = 0; i < 4; i++) g.rect(11 + i * 4, 51, 2, 42, i % 2 ? '#e6d6ff' : '#ffffff'); for (let i = 0; i < 4; i++) g.rect(13 + i * 4, 51, 2, 42, '#c9aef0'); g.rect(8, 92, 20, 5, '#ffffff');
    palmeira(g, 140 + sen(s) * .6, 98, 38, '#3a1f7a'); for (let i = 0; i < 3; i++) lin(g, 44 + i * 14, 30 + i * 3, 52 + i * 14, 22 + i * 3, '#ff71ce');
  } },
{ id: '19', nome: 'Código de Barras', sky: '#f5e400', low: '#f5e400', on: '#1d1f25', bar: '#1d1f25', bar2: '#1d1f25', line: '#f5e400', ink: '#f5e400', soft: '#b0a62a', acc: '#19d9f0', go: '#ff2a8a', goink: '#1f0010', wave: '#1d1f25', forma: 'reto', chao: 0, bloco: 'quadro', lente: 'barra', brilho: 0, aro: '#1d1f25', pt: '#c9176a',
  tons: ['#1d1f25', '#d11a6c', '#0f8fa0', '#1d1f25', '#d11a6c', '#0f8fa0'], cam: ['#1d1f25', '#f5e400'],
  cena(g, t, s) {
    let x = 4; for (let i = 0; x < 154; i++) { const w = [1, 3, 1, 2, 4, 1, 1, 2, 3, 1][i % 10]; g.rect(x, 44, w, 40, '#d9ca00'); x += w + [2, 1, 3, 1, 2][i % 5]; }
    g.txt('5 901234 567890', 80, 87, '#a89d00', .5);
    for (let i = -2; i < 14; i++) { const o = mod(s * 8, 16) + i * 16; pol(g, [[o, 113], [o + 8, 113], [o + 16, 103], [o + 8, 103]], '#1d1f25'); }
    g.rect(4, 44 + mod(s * 18, 40), 152, 1, '#ff2a8a'); g.rect(4, 18, 16, 3, '#1d1f25'); g.rect(4, 23, 9, 2, '#ff2a8a'); g.rect(140, 18, 16, 3, '#1d1f25'); g.rect(147, 23, 9, 2, '#0f8fa0');
  } },
{ id: '20', nome: 'Horta Solar', sky: '#f9f0dc', low: '#dcebb8', on: '#2d5a34', bar: '#fffaf0', bar2: '#e6eccb', line: '#9db877', ink: '#2c4a33', soft: '#6f8a5f', acc: '#a34e28', go: '#f2b632', goink: '#432a00', wave: '#b9d68a', chao: 0, bloco: 'folha', lente: 'painel',
  tons: ['#2f8a4c', '#24477f', '#c9633a', '#d99a14', '#5b9a2a', '#a07a4a'], cam: ['#f6ecd6', '#c9704a'],
  cena(g, t, s) {
    est(g, 24, 34, 15, 10, 14, '#f7cf6a', s * .2); g.disc(24, 34, 9, '#f2b632');
    morro(g, 98, 4, 27, 20, '#8abf4f');
    for (const x of [102, 128]) { pol(g, [[x + 6, 80], [x + 28, 80], [x + 22, 98], [x, 98]], '#24477f'); for (let i = 1; i < 3; i++) lin(g, x + 6 + i * 7.3, 80, x + i * 7.3, 98, '#8fb4e0'); lin(g, x + 3, 89, x + 25, 89, '#8fb4e0'); g.rect(x + 12, 98, 2, 9, '#7a5638'); const k = mod(s * 14, 60) - 10; if (k < 24) lin(g, x + 6 + k, 81, x + k, 97, '#e9f3ff'); }
    for (let i = 0; i < 8; i++) { const x = 4 + i * 12, b = 1.5 * sen(s * 1.2 + i); g.rect(x, 100, 1, 10, '#2f7d48'); g.oval(x - 3 + b, 101, 3.5, 2, '#3f8f55'); g.oval(x + 4 + b, 98, 3.5, 2, '#5fae6f'); } g.rect(0, 108, 160, 6, '#c9704a');
  } },
{ id: '21', nome: 'Barbatana', sky: '#35b3a9', low: '#8fdcd0', on: '#163c39', bar: '#f9efd6', bar2: '#f0dfb8', line: '#24403f', ink: '#24403f', soft: '#6f7a66', acc: '#b2381c', go: '#cc4122', goink: '#ffffff', wave: '#f5e8c9', chao: 0, bloco: 'estrela', lente: 'atomo', brilho: 0,
  tons: ['#c9421f', '#24706b', '#d9971a', '#24403f', '#b8496a', '#7a7f6a'], cam: ['#35b3a9', '#e8502f'],
  cena(g, t, s) {
    pol(g, [[0, 113], [0, 76], [160, 40], [160, 113]], '#f5e8c9'); pol(g, [[0, 80], [0, 74], [160, 38], [160, 44]], '#e8502f');
    for (const [x, y, c] of [[14, 32, '#f5e8c9'], [142, 86, '#35b3a9'], [22, 100, '#f3bf3c']]) { pol(g, [[x - 10, y + 6], [x, y - 7], [x + 10, y + 6], [x, y]], c); }
    const X = 134, Y = 30; for (const k of [0, 1.05, 2.1]) { for (let j = 0; j < 48; j++) { const a = j / 48 * PI2, u = 15 * cos(a), v = 5 * sen(a); g.rect(X + u * cos(k) - v * sen(k), Y + u * sen(k) + v * cos(k), 1, 1, '#f9efd6'); } const a = s * 2 + k * 2, u = 15 * cos(a), v = 5 * sen(a); g.disc(X + u * cos(k) - v * sen(k), Y + u * sen(k) + v * cos(k), 2, '#e8502f'); } g.disc(X, Y, 3, '#f3bf3c');
    for (const [x, y] of [[50, 22], [12, 60], [150, 62], [60, 106], [104, 104]]) bri(g, x, y, 5 + 1.5 * sen(s * 2 + x), y > 80 ? '#e8502f' : '#f3bf3c');
  } },
{ id: '22', nome: 'Vitral', sky: '#232126', low: '#232126', on: '#f3e3b3', bar: '#35313a', bar2: '#232126', line: '#a7abb4', ink: '#f1efe9', soft: '#b4afb8', acc: '#e6c46a', go: '#a51e38', goink: '#ffffff', wave: '#a7abb4', chao: 0, bloco: 'arco', lente: 'rosa', aro: '#a7abb4', brilho: 0, pt: '#f1d27a', forma: 'corte',
  tons: ['#a51e38', '#3d64a8', '#8f6d17', '#2f7d57', '#7a4aa0', '#5f5c68'], cam: ['#232126', '#a51e38'],
  cena(g, t, s) {
    const C = ['#7d1a2e', '#2f4d80', '#87691f', '#245f43', '#5b3a78'], L = ['#a51e38', '#3d64a8', '#b08a2b', '#2f7d57', '#7a4aa0'];
    for (let j = -1; j < 7; j++) for (let i = -1; i < 9; i++) { const x = i * 20 + (j % 2 ? 10 : 0), y = 22 + j * 16, k = mod(i * 3 + j * 2, 5); pol(g, [[x + 10, y - 7], [x + 19, y + 8], [x + 10, y + 23], [x + 1, y + 8]], sen(s * .9 + i * .8 + j * 1.1) > .35 ? L[k] : C[k]); }
    g.rect(0, 14, 160, 2, '#0f0e12'); g.rect(0, 111, 160, 2, '#0f0e12'); g.disc(80, 68, 38, '#17151a'); g.ring(80, 68, 37, 37, 1, '#a7abb4');
  } },
{ id: '23', nome: 'Essencial', sky: '#f6f6f4', low: '#ecebe7', on: '#3d3b38', bar: '#f6f6f4', bar2: '#f6f6f4', line: '#d6d3cc', ink: '#3d3b38', soft: '#8b8880', acc: '#c93a18', go: '#ff5a36', goink: '#2a0800', wave: '#dedbd4', chao: 0, bloco: 'seixo', lente: 'traco', brilho: 0, aro: '#ecebe7',
  tons: ['#ffffff'], cam: ['#ffffff', '#e2e0db'],
  cena(g, t, s) { g.rect(0, 96, 160, 1, '#d6d3cc'); g.disc(80 + 70 * sen(s * .35), 96.5, 2.6, '#ff5a36'); } },
{ id: '24', nome: 'Tudo Junto', sky: '#7b3fd1', low: '#ff5b9f', on: '#ffffff', bar: '#fffdf0', bar2: '#ffe9a8', line: '#1c1c28', ink: '#1c1c28', soft: '#6a5a7c', acc: '#c21f6d', go: '#ffc21a', goink: '#2b1c00', wave: '#ffffff', chao: 0, bloco: 'flor', lente: 'tudo', aro: '#1c1c28',
  tons: ['#2a57d6', '#ff3b30', '#1c9c78', '#ff7a1a', '#7b3fd1', '#17a0b0'], cam: ['#ff5b9f', '#7b3fd1'],
  cena(g, t, s) {
    for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) g.rect(i * 8, 14 + j * 8, 8, 8, (i + j) % 2 ? '#1c1c28' : '#fffdf0');
    for (let i = -2; i < 9; i++) { const o = 104 + i * 10 + mod(s * 5, 10); pol(g, [[Math.max(104, o), 14], [Math.max(104, o + 5), 14], [Math.max(104, o - 43), 62], [Math.max(104, o - 48), 62]], '#ffc21a'); }
    g.rect(0, 62, 56, 52, '#17b8c8'); for (let y = 66; y < 114; y += 8) onda(g, y, 2.5, 5, s * 8, '#ffffff', 2, 0, 56);
    g.rect(104, 62, 56, 52, '#ff7a1a'); for (let y = 66; y < 118; y += 9) for (let x = 104; x < 160; x++) g.rect(x, Math.min(112, y + Math.abs(mod(x + s * 6, 12) - 6)), 1, 2, '#7b3fd1');
    for (const [x, y] of [[66, 100], [94, 100], [62, 56], [98, 56], [80, 106]]) flor(g, x, y, 8, 6, x % 4 ? '#ffffff' : '#ffc21a', '#ff3b30', s * .5);
  } },
{ id: '25', nome: 'Estrelinhas', sky: '#dfe5ee', low: '#8fcdee', on: '#2b4a8f', bar: '#ffffff', bar2: '#d9e6f2', line: '#93a9c9', ink: '#34487c', soft: '#707fa1', acc: '#b82873', go: '#c6f03c', goink: '#2a3a00', wave: '#ffffff', bloco: 'estrela', lente: 'brilho',
  tons: ['#5b7fd0', '#e8479c', '#7a6fe0', '#36a7c4', '#8ab01a', '#8c99b0'], cam: ['#c9ced6', '#9fd8f2'],
  cena(g, t, s) {
    planeta(g, 134, 90, 13, '#ff8cc8', '#ffc4e3', '#ffffff'); planeta(g, 18, 34, 7, '#c6f03c', '#e9ffa0', '#5b7fd0');
    for (let i = 0; i < 13; i++) { const r = 4 + 3 * sen(s * 1.8 + i * 1.9); if (r > 1) bri(g, mod(i * 41 + 30, 158), 20 + i * 29 % 86, r, i % 3 ? '#ffffff' : i % 2 ? '#ff4fa8' : '#5b7fd0'); }
  } },
{ id: '26', nome: 'Tinta Fresca', sky: '#ff7a1f', low: '#ff9a3f', on: '#17171b', bar: '#17171b', bar2: '#17171b', line: '#bdf02f', ink: '#ffffff', soft: '#c9c9d2', acc: '#bdf02f', go: '#ff2f86', goink: '#1f0010', wave: '#17171b', chao: 0, bloco: 'selo', lente: 'borrao', aro: '#17171b', brilho: 0,
  tons: ['#ff2f86', '#159ab5', '#6f9a0c', '#7a3fe0', '#d8400c', '#4d4d5a'], cam: ['#ff7a1f', '#19c8ea'],
  cena(g, t, s) {
    for (let i = 0; i < 14; i++) { const h = 6 + i * 13 % 17 + 3 * sen(s * .7 + i * 1.9), x = i * 12, c = i % 5 === 2 ? '#19c8ea' : i % 5 === 4 ? '#bdf02f' : '#17171b', w = 6 + i % 3 * 2; g.rect(x, 14, w, h, c); g.disc(x + w / 2, 14 + h, w / 2 + .8, c); }
    for (const [x, y, r, c] of [[18, 92, 9, '#19c8ea'], [142, 86, 11, '#bdf02f'], [124, 104, 5, '#ff2f86']]) { g.disc(x, y, r, c); for (let k = 0; k < 7; k++) g.disc(x + r * 1.45 * cos(k * .95), y + r * 1.45 * sen(k * .95), 1 + k % 3 * .8, c); }
    pol(g, [[150, 40], [139, 58], [146, 58], [141, 72], [155, 53], [148, 53], [154, 40]], '#ffffff'); for (let i = 0; i < 3; i++) { const x = 8 + i * 9 + mod(s * 8, 9); pol(g, [[x, 60], [x + 6, 66], [x, 72], [x + 2, 66]], '#ffffff'); }
  } }
];
window.dsiTemas = { lista: TEMAS, lente: LENTE };
})();
