/* dsiCam: a interface da tela, em 160 × 128 pontos.
   Só usa retângulo, círculo, elipse e letra de pontos, com cores RGB565.
   São os mesmos desenhos que a biblioteca da tela faz no ESP32.
   Os temas das skins ficam em temas.js, que é carregado antes deste arquivo.
   Uso: const ui = Tela(canvas, {on: {luz, papel, muda}}); ui.liga(); ui.gira(1); ui.foto(); ui.volta(); */
(function () {
const W = 160, H = 128, mod = (a, n) => ((a % n) + n) % n, lerp = (a, b, t) => a + (b - a) * t;
const L = s => window.tr ? window.tr(s) : s; /* idioma do site; sem ele, fica em português */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- cores ---------- */
const memo = new Map();
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const q = c => { let r = memo.get(c); if (!r) { const [a, b, d] = rgb(c); r = hex([(a >> 3) * 255 / 31, (b >> 2) * 255 / 63, (d >> 3) * 255 / 31]); if (memo.size > 5000) memo.clear(); memo.set(c, r); } return r; };
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => lerp(v, y[i], t))); };

const TEMAS = {
  Jardim: { sky: '#ffffff', low: '#cfeaf2', dot: '#d5e9ef', bar: '#ffffff', bar2: '#dcecf1', line: '#a9cfda', ink: '#24434e', soft: '#6f929d', acc: '#27a5c6', go: '#a4d62a', goink: '#22380a', wave: '#9fd6e4', on: '#24434e', on2: '#6f929d', pt: '#27a5c6', apagado: .35 },
  Vapor: { sky: '#33206b', low: '#ff8cc6', dot: '#5b3a94', bar: '#fdf0ff', bar2: '#e6cdf8', line: '#b78be0', ink: '#432470', soft: '#8a67b5', acc: '#e0509f', go: '#6df0de', goink: '#123c44', wave: '#ffc6e6', on: '#ffffff', on2: '#432470', pt: '#ffffff', apagado: .75 }
};
for (const x of window.dsiTemas?.lista ?? []) TEMAS[x.nome] = x;

/* ---------- letra de pontos ---------- */
const F = {};
const def = (off, s) => s.trim().split(/\s+/).forEach(p => { const i = p.indexOf('=', 1); F[p.slice(0, i)] = { off, r: p.slice(i + 1).split('/') }; });
def(0, `A=.###./#...#/#...#/#####/#...#/#...#/#...# B=####./#...#/#...#/####./#...#/#...#/####. C=.###./#...#/#..../#..../#..../#...#/.###. D=####./#...#/#...#/#...#/#...#/#...#/####. E=####/#.../#.../###./#.../#.../#### F=####/#.../#.../###./#.../#.../#... G=.###./#...#/#..../#.###/#...#/#...#/.###. H=#...#/#...#/#...#/#####/#...#/#...#/#...# I=###/.#./.#./.#./.#./.#./### J=..##/...#/...#/...#/...#/#..#/.##. K=#...#/#..#./#.#../##.../#.#../#..#./#...# L=#.../#.../#.../#.../#.../#.../#### M=#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...# N=#...#/##..#/##..#/#.#.#/#..##/#..##/#...# O=.###./#...#/#...#/#...#/#...#/#...#/.###. P=####./#...#/#...#/####./#..../#..../#.... Q=.###./#...#/#...#/#...#/#.#.#/#..#./.##.# R=####./#...#/#...#/####./#.#../#..#./#...# S=.####/#..../#..../.###./....#/....#/####. T=#####/..#../..#../..#../..#../..#../..#.. U=#...#/#...#/#...#/#...#/#...#/#...#/.###. V=#...#/#...#/#...#/#...#/.#.#./.#.#./..#.. W=#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...# X=#...#/#...#/.#.#./..#../.#.#./#...#/#...# Y=#...#/#...#/.#.#./..#../..#../..#../..#.. Z=#####/....#/...#./..#../.#.../#..../#####
0=.##./#..#/#..#/#..#/#..#/#..#/.##. 1=..#./.##./..#./..#./..#./..#./.### 2=.##./#..#/...#/..#./.#../#.../#### 3=.##./#..#/...#/.##./...#/#..#/.##. 4=...#/..##/.#.#/#..#/####/...#/...# 5=####/#.../###./...#/...#/#..#/.##. 6=.##./#.../#.../###./#..#/#..#/.##. 7=####/...#/...#/..#./..#./.#../.#.. 8=.##./#..#/#..#/.##./#..#/#..#/.##. 9=.##./#..#/#..#/.###/...#/...#/.##.
b=#.../#.../###./#..#/#..#/#..#/###. d=...#/...#/.###/#..#/#..#/#..#/.### f=.##/#../###/#../#../#../#.. h=#.../#.../###./#..#/#..#/#..#/#..# i=#/./#/#/#/#/# j=.#/../.#/.#/.#/.#/.#/.#/#. k=#.../#.../#..#/#.#./##../#.#./#..# l=#./#./#./#./#./#./.# t=.#./.#./###/.#./.#./.#./..#
!=#/#/#/#/#/./# ?=.##./#..#/...#/..#./.#../..../.#.. /=...#/...#/..#./..#./.#../.#../#... %=##..#/##.#./...#./..#../.#.../.#.##/#..##`);
def(2, `a=.##./...#/.###/#..#/.### c=.##/#../#../#../.## e=.##./#..#/####/#.../.### g=.###/#..#/#..#/#..#/.###/...#/.##. m=####./#.#.#/#.#.#/#.#.#/#.#.# n=###./#..#/#..#/#..#/#..# o=.##./#..#/#..#/#..#/.##. p=###./#..#/#..#/#..#/###./#.../#... q=.###/#..#/#..#/#..#/.###/...#/...# r=#.#/##./#../#../#.. s=.###/#.../.##./...#/###. u=#..#/#..#/#..#/#..#/.### v=#...#/#...#/#...#/.#.#./..#.. w=#...#/#.#.#/#.#.#/#.#.#/.#.#. x=#.#/#.#/.#./#.#/#.# y=#..#/#..#/#..#/#..#/.###/...#/.##. z=####/...#/.##./#.../####
+=.../.#./###/.#. -=.../.../### :=./#/./#`);
def(6, `.=# ,=.#/.#/#.`);
const ACC = { '\u0301': ['..#', '.#.'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'], '\u0300': ['.#.', '..#'] };
const glyphs = s => { const o = []; for (const ch of s.normalize('NFD')) { if (ACC[ch] || ch === '\u0327') o[o.length - 1].a = ch; else o.push({ c: ch, g: F[ch] }); } return o; };
const adv = e => e.c === ' ' ? 3 : (e.g ? e.g.r[0].length : 3) + 1;

/* ---------- desenho ---------- */
function pen(ctx) {
  const g = {
    ctx,
    rect(x, y, w, h, c) { ctx.fillStyle = q(c); ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
    grad(x, y, w, h, a, b) { for (let i = 0; i < h; i++) g.rect(x, y + i, w, 1, mix(a, b, i / Math.max(1, h - 1))); },
    rr(x, y, w, h, r, a, b) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); r = Math.min(r, w / 2, h / 2); for (let i = 0; i < h; i++) { const d = i < r ? r - i - .5 : i >= h - r ? i - h + r + .5 : 0, s = d ? Math.round(r - Math.sqrt(Math.max(0, r * r - d * d))) : 0; g.rect(x + s, y + i, w - 2 * s, 1, b ? mix(a, b, i / Math.max(1, h - 1)) : a); } },
    forma: 'redondo',
    corte(x, y, w, h, r, a, b) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (let i = 0; i < h; i++) { const s = Math.max(0, Math.ceil(r - Math.min(i, h - 1 - i))); g.rect(x + s, y + i, w - 2 * s, 1, b ? mix(a, b, i / Math.max(1, h - 1)) : a); } },
    box(x, y, w, h, r, edge, a, b) { const c = g.forma === 'corte', f = c ? g.corte : g.rr, k = c ? Math.min(5, r * .6) : g.forma === 'reto' ? 0 : r; f(x, y, w, h, k, edge); f(x + 1, y + 1, w - 2, h - 2, Math.max(0, k - (c ? .6 : 1)), a, b); },
    disc(cx, cy, r, c) { g.oval(cx, cy, r, r, c); },
    oval(cx, cy, rx, ry, c) { for (let y = Math.ceil(cy - ry); y < cy + ry; y++) { const t = (y + .5 - cy) / ry; if (t * t >= 1) continue; const s = rx * Math.sqrt(1 - t * t), a = Math.round(cx - s), b = Math.round(cx + s); if (b > a) g.rect(a, y, b - a, 1, c); } },
    ring(cx, cy, rx, ry, w, c) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) { const t = (y + .5 - cy) / ry; if (t * t >= 1) continue; const o = rx * Math.sqrt(1 - t * t), u = (y + .5 - cy) / (ry - w), i = u * u < 1 ? (rx - w) * Math.sqrt(1 - u * u) : 0, a = Math.round(cx - o), b = Math.round(cx + o), p = Math.round(cx - i), z = Math.round(cx + i); if (p >= z) g.rect(a, y, b - a, 1, c); else { g.rect(a, y, Math.max(1, p - a), 1, c); g.rect(Math.min(z, b - 1), y, Math.max(1, b - z), 1, c); } } },
    len: s => glyphs(L(s)).reduce((n, e) => n + adv(e), -1),
    txt(s, x, y, c, al = 0, k = 1) { x = Math.round(x - g.len(s) * k * al); y = Math.round(y); const put = (rows, X, Y) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') g.rect(X + i * k, Y + j * k, k, k, c); }); for (const e of glyphs(L(s))) { if (e.g) { const low = e.g.off === 2, rows = e.a && e.c === 'i' ? ['.', '.', '#', '#', '#', '#', '#'] : e.g.r; put(rows, x, y + e.g.off * k); const w = e.g.r[0].length; if (e.a === '\u0327') put(['.#', '#.'], x + k * (w - 2), y + 7 * k); else if (e.a) { const a = ACC[e.a]; put(a, x + Math.round((w - a[0].length) / 2) * k, y + (low || e.c === 'i' ? -1 : -3) * k); } } x += adv(e) * k; } }
  };
  return g;
}
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; return [c, x]; };

/* ---------- fotos de exemplo, com profundidade: o muda de lente para lente ---------- */
function cena(v, o, filtro) {
  const [c, x] = sheet(160, 120), g = pen(x), hill = (base, amp, len, sh, col) => { for (let i = 0; i < 160; i++) { const y = base - amp * (.5 + .5 * Math.sin((i - sh) / len)) - amp * .4 * Math.sin((i - sh) / len * 2.3); g.rect(i, y, 1, 120 - y, col); } };
  const gente = (px, roupa) => { g.oval(px, 113, 25, 4, '#4f8f45'); g.rr(px - 19, 76, 38, 44, 15, roupa, mix(roupa, '#000000', .18)); g.rect(px - 4, 68, 8, 10, '#e3ad82'); g.oval(px, 55, 15, 17, '#f4c8a0'); g.oval(px, 44, 17, 11, '#3a2820'); g.rect(px - 16, 44, 5, 16, '#3a2820'); g.rect(px + 11, 44, 5, 16, '#3a2820'); g.rect(px - 7, 55, 3, 4, '#2a1a14'); g.rect(px + 4, 55, 3, 4, '#2a1a14'); g.rect(px - 5, 62, 1, 2, '#b5554c'); g.rect(px + 4, 62, 1, 2, '#b5554c'); g.rect(px - 4, 64, 8, 2, '#b5554c'); g.rect(px - 3, 64, 6, 1, '#ffffff'); g.rect(px - 10, 61, 3, 2, '#f3a08c'); g.rect(px + 7, 61, 3, 2, '#f3a08c'); g.rr(px + 17, 58, 8, 22, 4, '#f4c8a0'); g.rect(px + 18, 50, 2, 10, '#f4c8a0'); g.rect(px + 22, 50, 2, 10, '#f4c8a0'); };
  if (v === 0) { g.grad(0, 0, 160, 84, '#86cdf0', '#e2f5f4'); g.disc(128 + o * .2, 24, 11, '#fff6c0'); hill(74, 24, 26, 20 + o * .4, '#8fc3bf'); hill(84, 12, 17, 60 + o * .7, '#6fae7d'); g.rect(0, 84, 160, 36, '#86c465'); g.rect(28 + o * .9, 58, 6, 34, '#7a5638'); g.disc(31 + o * .9, 48, 17, '#3f9150'); g.disc(25 + o * .9, 42, 7, '#63b36a'); gente(98 + o * 1.8, '#ef5f8a'); }
  if (v === 1) { g.grad(0, 0, 160, 72, '#5a3aa0', '#ffb08a'); g.disc(84 + o * .2, 52, 24, '#ffe08a'); for (let i = 0; i < 5; i++) g.rect(56, 50 + i * 5, 56, 1 + i * .4, '#f59a8e'); g.grad(0, 72, 160, 48, '#e07fa8', '#3d3a8c'); for (let i = 0; i < 9; i++) g.rect(84 + o * .3 - 20 + (i * 13) % 22, 76 + i * 4, 18 - i, 1, '#ffe0b0'); const p = 30 + o * 1.9; for (let i = 0; i < 74; i++) g.rect(p + Math.round(6 * Math.sin(i / 30)), 46 + i, 5, 1, '#2a1c4a'); [[-20, 6], [-14, -7], [0, -12], [15, -7], [21, 6]].forEach(([a, b]) => { for (let i = 0; i <= 20; i++) { const t = i / 20; g.rect(p + 2 + a * t, 46 + b * t + 9 * t * t - 6 * t, 4, 4 - 3 * t, '#2a1c4a'); } }); }
  if (v === 2) { g.rect(0, 0, 160, 120, '#f6e3b4'); g.rect(104 + o * .3, 10, 44, 48, '#ffffff'); g.grad(107 + o * .3, 13, 38, 42, '#9adcf0', '#e6f7ee'); g.rect(125 + o * .3, 13, 2, 42, '#ffffff'); g.rect(0, 92, 160, 28, '#c98f5c'); g.rr(118 + o, 74, 20, 22, 4, '#e07a4a'); g.oval(128 + o, 64, 13, 11, '#5aa45a'); const p = 62 + o * 1.8; g.oval(p, 104, 30, 18, '#f2a04a'); for (const s of [-1, 1]) for (let i = 0; i < 14; i++) g.rect(p + s * 17 - (i / 2), 38 + i, i, 1, '#f2a04a'); g.oval(p, 64, 25, 20, '#f2a04a'); g.oval(p, 71, 12, 9, '#fff1dc'); g.oval(p - 10, 61, 4, 5, '#3c5a2c'); g.oval(p + 10, 61, 4, 5, '#3c5a2c'); g.rect(p - 11, 58, 2, 2, '#ffffff'); g.rect(p + 9, 58, 2, 2, '#ffffff'); g.rect(p - 2, 67, 4, 2, '#d8607a'); g.rect(p - 26, 70, 13, 1, '#c97a30'); g.rect(p + 13, 70, 13, 1, '#c97a30'); g.rect(p - 5, 45, 2, 6, '#c97a30'); g.rect(p, 44, 2, 8, '#c97a30'); g.rect(p + 5, 45, 2, 6, '#c97a30'); }
  if (v === 3) { g.grad(0, 0, 160, 120, '#14204e', '#5d6fb8'); g.disc(118 + o * .1, 26, 13, '#fdf6d8'); g.disc(123 + o * .1, 23, 11, '#223066'); for (let i = 0; i < 22; i++) g.rect((i * 47) % 160, (i * 29) % 60, 1, 1, '#ffffff'); for (let b = 0; b < 8; b++) { const bx = b * 23 - 8 + o * .6, bh = 34 + (b * 17) % 30; g.rect(bx, 100 - bh, 20, bh, b % 2 ? '#26315f' : '#1f2850'); for (let k = 0; k < 12; k++) if ((k * 7 + b * 3) % 4) g.rect(bx + 3 + (k % 3) * 5, 104 - bh + (k / 3 | 0) * 8, 3, 4, (k + b) % 3 ? '#ffd873' : '#7de0e8'); } g.rect(0, 98, 160, 22, '#182044'); const p = 44 + o * 1.8; g.rect(p, 0, 1, 40, '#0c1230'); g.oval(p, 58, 17, 20, '#ff6a5c'); for (let i = -2; i < 3; i++) g.rect(p - 16, 58 + i * 7, 32, 1, '#d84a48'); g.rect(p - 7, 37, 14, 4, '#22305e'); g.rect(p - 7, 76, 14, 4, '#22305e'); }
  if (filtro) { const d = x.getImageData(0, 0, 160, 120), a = d.data; for (let i = 0; i < a.length; i += 4) { if (filtro === 2) a[i] = a[i + 1] = a[i + 2] = .3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2]; else { const n = ((i * 7919) % 13) - 6; a[i] = a[i] * .82 + 38 + n; a[i + 1] = a[i + 1] * .84 + 34 + n; a[i + 2] = a[i + 2] * .8 + 48 + n; } } x.putImageData(d, 0, 0); }
  return c;
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function termica(src) { const [c, x] = sheet(80, 60); x.drawImage(src, 0, 0, 80, 60); const d = x.getImageData(0, 0, 80, 60), a = d.data; for (let i = 0; i < a.length; i += 4) { const p = i / 4, l = .3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2], v = l / 255 * 1.12 > (BAYER[(p % 80 % 4) + ((p / 80 | 0) % 4) * 4] + .5) / 16; a[i] = a[i + 1] = a[i + 2] = v ? 255 : 30; } x.putImageData(d, 0, 0); return c; }

/* ---------- formato dos ícones: u e v vão de -1 a 1 ---------- */
const BLOCO = {
  seixo: (u, v) => { const a = Math.max(0, Math.abs(u) - .55), b = Math.max(0, Math.abs(v) - .55); return a * a + b * b <= .2025; },
  quadro: () => true, disco: (u, v) => u * u + v * v <= 1.06,
  corte: (u, v) => Math.abs(u) + Math.abs(v) <= 1.58,
  hexa: (u, v) => Math.abs(u) + Math.max(0, Math.abs(v) - .2) * .5 <= 1.0,
  pedra: (u, v) => Math.abs(u) ** 2.5 + Math.abs(v / .92) ** 2.5 <= 1,
  arco: (u, v) => v > -.15 || Math.abs(u) <= 1 - .8 * ((-.15 - v) / .85) ** 1.9,
  folha: (u, v) => { const k = u * v > 0 ? 0 : .85, a = Math.max(0, Math.abs(u) - 1 + k), b = Math.max(0, Math.abs(v) - 1 + k); return a * a + b * b <= k * k; },
  gota: (u, v) => v < -.3 && Math.abs(u) < .95 * ((v + 1.05) / .75) ** .7 || (u / .98) ** 2 + ((v - .12) / .9) ** 2 <= 1,
  flor: (u, v) => Math.hypot(u, v) <= .93 + .08 * Math.cos(8 * Math.atan2(v, u)),
  selo: (u, v) => Math.hypot(u, v) <= .88 + .12 * Math.abs(((Math.atan2(v, u) / Math.PI * 7 + 14) % 1) * 2 - 1),
  estrela: (u, v) => Math.hypot(u, v) <= .9 + .1 * Math.cos(4 * Math.atan2(v, u)),
  coracao: (u, v) => { const a = Math.abs(u); return (a - .47) ** 2 + (v + .42) ** 2 <= .29 || v > -.42 && a <= 1.02 - Math.max(0, v + .3) ** 1.5 * .66; }
}, linhas = new Map();
/* largura de cada linha do ícone, guardada por formato e tamanho */
function perfil(f, n) {
  const k = f + n; if (linhas.has(k)) return linhas.get(k);
  const L = []; for (let j = 0; j < n; j++) { let a = -1, b = -1; for (let i = 0; i < n; i++) if (BLOCO[f]((i + .5) / n * 2 - 1, (j + .5) / n * 2 - 1)) { if (a < 0) a = i; b = i; } L.push(a < 0 ? null : [a, b - a + 1]); }
  linhas.set(k, L); return L;
}
const claro = c => { const [r, g, b] = rgb(c); return (.3 * r + .59 * g + .11 * b) / 255; };

/* ---------- aparelho ---------- */
const APPS = [['wiggle', 'Wigglegram'], ['foto', 'Foto'], ['sobre', 'Sobreposição'], ['album', 'Álbum'], ['print', 'Imprimir'], ['cfg', 'Ajustes']];
const TILE = { wiggle: ['#86e2f2', '#1b9cc4'], foto: ['#d8f270', '#7fb516'], sobre: ['#dccbff', '#8b74dc'], album: ['#ffcfe0', '#ee5f97'], print: ['#ffe6a0', '#ee9f24'], cfg: ['#e4ecef', '#8ca3ae'] };
const ORDEM = APPS.map(a => a[0]);
const VEL = [['Lento', 170], ['Normal', 110], ['Rápido', 70]], FILTRO = ['Normal', 'Lavado', 'P e B'];
const IDA = [-8, -4, 0, 4, 8, 4, 0, -4];

window.Tela = function (canvas, opt = {}) {
  canvas.width = W; canvas.height = H;
  const cx = canvas.getContext('2d'); cx.imageSmoothingEnabled = false;
  const g = pen(cx), on = opt.on || {}, cache = new Map(), [gc, gx] = sheet(160, 120);
  const S = { scr: 'boot', t: 0, now: 0, alvo: 0, pos: 0, mode: 0, op: 0, alb: 0, cfg: 0, tema: 'Jardim', vel: 1, grade: 0, filtro: 0, flash: 1, cena: 0, mod: opt.mod !== false, pic: null, de: 'home', toast: '', tt: -9e9, tremor: -9e9, papel: 0, luz: -1,
    fotos: [{ v: 0, w: 1 }, { v: 2, w: 0 }, { v: 1, w: 1 }, { v: 3, w: 0 }, { v: 2, w: 1 }, { v: 1, w: 0 }], ...opt.S };
  const T = () => TEMAS[S.tema], foto = (v, o = 0) => { const k = v + '|' + Math.round(o) + '|' + S.filtro; if (!cache.has(k)) cache.set(k, cena(v, Math.round(o), S.filtro)); return cache.get(k); };
  const vai = (s, x) => { S.scr = s; S.t = S.now; Object.assign(S, x); if (s !== 'dispara') luz(-1); on.muda && on.muda(S); };
  const luz = i => { if (S.luz !== i) { S.luz = i; on.luz && on.luz(i, S.flash); } };
  const papel = p => { S.papel = p; on.papel && on.papel(p, S.pic); };
  const balanco = p => p.w && !calm ? IDA[Math.floor(S.now / VEL[S.vel][1]) % 8] : 0;

  /* peças da interface */
  function fundo(cy) {
    const t = T(); g.grad(0, 0, W, H, t.sky, t.low);
    if (t.cena) t.cena(g, t, calm ? 1.2 : S.now / 1000);
    else if (S.tema === 'Vapor') { g.disc(80, 78, 40, '#ffd27a'); for (let i = 0; i < 7; i++) g.rect(38, 74 + i * 6, 84, 1 + i * .6, mix(t.sky, t.low, (74 + i * 6) / H)); }
    else for (let y = 20; y < 110; y += 8) for (let x = 4; x < W; x += 8) g.rect(x, y, 1, 1, t.dot);
    if (cy && t.chao !== 0) { const f = calm ? .4 : (S.now / 2600) % 1; for (let i = 0; i < 4; i++) { const k = (i + f) / 4, r = 14 + k * 70; g.ring(80, cy, r, r * .24, 1, mix(t.wave, t.low, k)); } }
  }
  /* letra em cima do papel de parede: nos temas das skins ela ganha um balão */
  function rotulo(s, y, c, k = 1) { const t = T(), w = g.len(s) * k + 12 + 4 * k; if (t.cena) g.box(80 - w / 2, y - 3 - k, w, 13 + 9 * (k - 1), 5, t.line, t.bar, t.bar2); g.txt(s, 80, y, t.cena ? t.ink : c, .5, k); }
  function topo(nome) {
    const t = T(); g.grad(0, 0, W, 13, t.bar, t.bar2); g.rect(0, 13, W, 1, t.line);
    if (nome) g.txt(nome, 6, 3, t.ink); else { for (let i = 0; i < 5; i++) g.rr(6 + i * 5, 5, 4, 4, 1.4, i === 2 ? t.go : t.acc); g.txt('dsiCam', 34, 3, t.ink); }
    let x = 154; const n = String(S.fotos.length); g.txt(n, x, 3, t.ink, 1); x -= g.len(n) + 10; g.rr(x, 3, 7, 8, 1, t.soft); g.rect(x + 5, 3, 2, 2, t.bar); g.rect(x + 1, 4, 1, 2, t.bar); g.rect(x + 3, 4, 1, 2, t.bar);
    if (S.mod) { x -= 13; g.rr(x, 5, 10, 6, 1, t.acc); g.rect(x + 2, 2, 6, 4, t.bar); g.rect(x + 2, 2, 6, 1, t.acc); g.rect(x + 2, 8, 6, 1, t.bar); }
  }
  function dica(a, b) {
    const t = T(); g.rect(0, 113, W, 1, t.line); g.grad(0, 114, W, 14, t.bar, t.bar2);
    g.disc(9, 121, 4, mix(t.go, '#000000', .25)); g.disc(9, 120.5, 3.5, t.go); g.txt(a, 17, 117, t.ink);
    if (b) { const w = g.len(b); g.txt(b, 154, 117, t.ink, 1); g.disc(146 - w, 121, 4.5, t.acc); g.disc(146 - w, 121, 2, t.bar); }
  }
  function bloco(f, x, y, s, a, b, ate = 1) { const n = Math.round(s), X = Math.round(x - n / 2), Y = Math.round(y - n / 2), L = perfil(f, n); for (let j = 0; j < n * ate; j++) if (L[j]) g.rect(X + L[j][0], Y + j, L[j][1], 1, b ? mix(a, b, j / (n * ate)) : a); }
  function icone(n, x, y, s) {
    const m = T(), c = m.tons && m.tons[ORDEM.indexOf(n) % m.tons.length], aperta = { coracao: .76, estrela: .84, gota: .88 }[m.bloco] || 1, k = s / 40 * aperta, liso = m.brilho === 0, [a, b] = c ? [liso ? c : mix(c, '#ffffff', .32), c] : TILE[n], p = (dx, dy) => [x + dx * k, y + dy * k], B = (dx, dy, w, h, r, c) => g.rr(...p(dx, dy), Math.max(1, w * k), Math.max(1, h * k), r * k, c);
    if (m.bloco) { if (aperta < 1) s *= m.bloco === 'coracao' ? 1.12 : 1.08; bloco(m.bloco, x, y + 1, s, mix(b, '#10202a', .55)); bloco(m.bloco, x, y, s, m.aro || '#ffffff'); bloco(m.bloco, x, y, s - Math.max(2, Math.round(s * .085)), a, b); if (!liso) bloco(m.bloco, x, y, s - Math.max(3, Math.round(s * .15)), mix(a, '#ffffff', .4), a, .38); }
    else { g.rr(x - s / 2, y - s / 2 + 1, s, s, 9 * k, mix(b, '#10202a', .45)); g.rr(x - s / 2, y - s / 2, s, s, 9 * k, '#ffffff'); g.rr(x - s / 2 + 1.5, y - s / 2 + 1.5, s - 3, s - 3, 8 * k, a, b); g.rr(x - s / 2 + 3, y - s / 2 + 2, s - 6, s * .4, 6 * k, mix(a, '#ffffff', .5), mix(a, '#ffffff', .15)); }
    const luz = c && claro(c) > .7, w = luz ? m.ink : '#ffffff', d = luz ? mix(c, m.ink, .3) : mix(b, '#10202a', .45);
    if (n === 'wiggle') { for (const i of [-2, 2, -1, 1, 0]) { const X = Math.round(x + i * 5.4 * k), Y = Math.round(y + k), R = Math.round((i ? 9 - Math.abs(i) : 10) * k); g.disc(X, Y, R, i ? mix(w, b, .16 * Math.abs(i)) : w); g.disc(X, Y, Math.max(1, R - Math.max(1, Math.round(2 * k))), i ? mix(b, a, .35) : d); if (!i && k > .5) { g.disc(X, Y, 5 * k, b); g.disc(X - 2 * k, Y - 2 * k, 2 * k, w); } } }
    if (n === 'foto') { B(-14, -8, 28, 20, 5, d); B(-14, -9, 28, 20, 5, w); B(-6, -13, 12, 6, 2, w); g.disc(...p(0, 1), 7 * k, d); g.disc(...p(0, 1), 5 * k, a); g.disc(...p(-2, -1), 2 * k, w); }
    if (n === 'sobre') { B(-13, -13, 19, 19, 4, w); B(-11, -11, 15, 15, 2, mix(a, b, .5)); B(-5, -5, 19, 19, 4, w); for (let i = 0; i < 15 * k; i++) for (let j = 0; j < 15 * k; j++) if ((i + j) % 2) g.rect(Math.round(x - 3 * k) + i, Math.round(y - 3 * k) + j, 1, 1, d); }
    if (n === 'album') { B(-15, -10, 26, 21, 3, d); B(-12, -12, 26, 21, 3, w); B(-10, -10, 22, 17, 1, '#9fe0f2'); g.disc(...p(6, -5), 3 * k, '#fff2a0'); for (let i = 0; i < 22; i++) { const h = 5 + 4 * Math.sin(i / 4); B(-10 + i, 7 - h, 1.2, h, 0, '#58ac62'); } }
    if (n === 'print') { B(-15, -11, 30, 12, 4, d); B(-15, -12, 30, 11, 4, w); B(-11, -5, 22, 3, 1, d); B(-8, -4, 16, 18, 1, w); B(-6, 1, 12, 2, 0, b); B(-6, 5, 8, 2, 0, b); B(-6, 9, 10, 2, 0, b); }
    if (n === 'cfg') [[-9, -4], [0, 6], [9, -8]].forEach(([dy, dx]) => { B(-13, dy - 1, 26, 3, 1.5, d); B(-13, dy - 1.5, 26, 3, 1.5, w); g.disc(...p(dx, dy), 4.5 * k, d); g.disc(...p(dx, dy - .5), 3.6 * k, w); });
  }
  const moldura = (img, x, y, w, h, sel) => { const t = T(); g.rr(x - 3, y - 2, w + 6, h + 6, 4, mix(t.low, '#10202a', .3)); g.rr(x - 3, y - 3, w + 6, h + 6, 4, sel || '#ffffff'); if (sel) g.rr(x - 1, y - 1, w + 2, h + 2, 2, '#ffffff'); cx.drawImage(img, x, y, w, h); };
  function escolha(nomes, i, y) { const t = T(), ws = nomes.map(n => g.len(n) + 14), tot = ws.reduce((a, b) => a + b, 0) + (nomes.length - 1) * 4; let x = Math.round(80 - tot / 2); nomes.forEach((n, j) => { const s = j === i; g.box(x, y - (s ? 1 : 0), ws[j], 15, 7, s ? mix(t.go, '#000000', .3) : t.line, s ? mix(t.go, '#ffffff', .45) : t.bar, s ? t.go : t.bar2); g.txt(n, x + 7, y + (s ? 3 : 4), s ? t.goink : t.ink); x += ws[j] + 4; }); }

  /* telas */
  const D = {
    boot(e) {
      const t = T(), k = Math.min(1, e / 1500), len = window.dsiTemas?.lente[t.lente]; if (t.cena) fundo(); else g.grad(0, 0, W, H, t.sky, t.low);
      if (!t.cena) for (let i = 0; i < 5; i++) { const r = ((e / 14 + i * 22) % 110); g.ring(80, 56, r + 14, r + 14, 1, mix(t.wave, mix(t.sky, t.low, .45), r / 110)); }
      const gap = (len ? 29 : 11) * Math.min(1, k * 1.4), bal = calm ? 0 : Math.sin(e / 160) * 3 * (1 - k);
      if (len) g.box(4, 38, 152, 36, 16, t.line, t.bar, t.bar2);
      for (const i of [0, 4, 1, 3, 2]) if (e > (len ? Math.abs(i - 2) : i) * 160) { const x = 80 + (i - 2) * gap + bal; if (len) len(g, x, 56, 13, i, t); else g.ring(x, 56, 14, 14, 3, i === 2 ? t.go : t.acc); }
      if (e > 900) rotulo('dsiCam', 84, t.on, 2); if (e > 1300 && !t.cena) g.txt('5 lentes', 80, 106, t.on2, .5);
      if (e > 2500) vai('home');
    },
    home() {
      const t = T(); S.pos = calm ? S.alvo : Math.abs(S.alvo - S.pos) < .02 ? S.alvo : lerp(S.pos, S.alvo, .28); fundo(95); topo();
      const c = Math.round(S.pos), ord = [-3, 3, -2, 2, -1, 1, 0].map(i => c + i);
      for (const i of ord) { const d = i - S.pos, a = Math.min(1, Math.abs(d)), s = lerp(44, 28, a), x = 80 + Math.sign(d) * (Math.abs(d) < 1 ? 48 * a : 48 + 36 * (Math.abs(d) - 1)); if (x < -20 || x > 180) continue; const pulo = a < .1 && !calm ? Math.max(0, Math.sin(S.now / 260)) * 3 : 0; if (a < .5) g.oval(80, 93, 17 - pulo, 3, mix(t.low, t.ink, .25)); icone(APPS[mod(i, 6)][0], x, 68 - pulo + a * 5, s); }
      const n = APPS[mod(S.alvo, 6)][1], w = g.len(n) + 20; g.box(80 - w / 2, 21, w, 18, 8, t.acc, t.bar, t.bar2); for (let i = 0; i < 4; i++) { g.rect(76 + i, 38 + i, 9 - 2 * i, 1, t.acc); if (i < 3) g.rect(77 + i, 38 + i, 7 - 2 * i, 1, t.bar2); } g.txt(n, 80, 26, t.ink, .5);
      if (t.cena) g.box(55, 101, 49, 9, 4, t.line, t.bar, t.bar2);
      for (let i = 0; i < 6; i++) { const s = i === mod(S.alvo, 6); g.rr(60 + i * 7, 104, s ? 6 : 3, 3, 1.5, s ? t.pt || t.acc : t.cena ? t.soft : mix(t.low, t.ink, t.apagado)); }
      dica('Abrir', 'Câmera');
    },
    visor() {
      const t = T(), o = calm ? 0 : Math.sin(S.now / 1300) * 2; cx.drawImage(foto(S.cena, o), 0, 0); g.rect(0, 120, W, 8, '#101a20');
      if (S.mode === 2) { gx.globalCompositeOperation = 'source-over'; gx.drawImage(foto(S.cena, o - 9), 0, 0); gx.globalCompositeOperation = 'destination-in'; gx.fillStyle = trama; gx.fillRect(0, 0, 160, 120); cx.drawImage(gc, 0, 0); }
      if (S.grade) for (let i = 2; i < 160; i += 4) { g.rect(i, 40, 2, 1, '#ffffff'); g.rect(i, 80, 2, 1, '#ffffff'); if (i < 118) { g.rect(53, i, 1, 2, '#ffffff'); g.rect(106, i, 1, 2, '#ffffff'); } }
      for (const [x, y, a, b] of [[44, 32, 1, 1], [115, 32, -1, 1], [44, 87, 1, -1], [115, 87, -1, -1]]) { g.rect(a > 0 ? x : x - 7, y, 8, 1, '#ffffff'); g.rect(x, b > 0 ? y : y - 7, 1, 8, '#ffffff'); }
      const n = APPS[S.mode][1], w = g.len(n) + 14; g.box(3, 3, w, 14, 7, t.line, t.bar, t.bar2); g.txt(n, 10, 6, t.ink); const c = String(S.fotos.length), v = g.len(c) + 14; g.box(157 - v, 3, v, 14, 7, t.line, t.bar, t.bar2); g.txt(c, 150, 6, t.ink, 1);
      if (S.flash) { g.box(139 - v, 3, 16, 14, 7, t.line, t.bar, t.bar2); [[3, 2], [2, 2], [1, 2], [0, 5], [2, 2], [1, 2], [0, 2]].forEach(([x, w], i) => g.rect(145 - v + x, 6 + i, w, 1, t.acc)); }
      g.box(37, 100, 86, 26, 13, t.line, t.bar, t.bar2); for (let i = 0; i < 3; i++) { const s = i === S.mode, x = 54 + i * 26; if (s) g.disc(x, 113, 12, t.go); icone(APPS[i][0], x, 113, s ? 17 : 14); }
    },
    dispara(e) {
      const t = T(), n = S.mode === 0 ? 5 : 1, i = Math.min(n - 1, Math.floor(e / 166)), o = n === 5 ? (i - 2) * 4 : 0; cx.drawImage(foto(S.cena, o), 0, 0); g.rect(0, 120, W, 8, '#101a20'); luz(e < n * 166 ? (n === 5 ? i : 2) : -1); if (S.flash && e < n * 166) { cx.fillStyle = 'rgba(255,255,255,.2)'; cx.fillRect(0, 0, W, 120); }
      if (e % 166 < 34 && e < n * 166 && !calm) { g.rect(0, 0, W, 4, '#ffffff'); g.rect(0, 116, W, 4, '#ffffff'); g.rect(0, 0, 4, 120, '#ffffff'); g.rect(156, 0, 4, 120, '#ffffff'); }
      g.box(30, 97, 100, 26, 13, t.line, t.bar, t.bar2); for (let k = 0; k < 5; k++) { const x = 46 + k * 17, u = n === 5 ? k <= i : k === 2; if (u) g.disc(x, 110, 8, t.go); g.ring(x, 110, 8, 8, 2, u ? mix(t.go, '#000000', .3) : t.line); if (u) g.txt(String(k + 1), x, 107, t.goink, .5); }
      if (e > n * 166 + 260) { S.pic = { v: S.cena, w: S.mode === 0 ? 1 : 0 }; vai('ficou', { op: 0 }); }
    },
    ficou() { const p = S.pic; fundo(); topo(p.w ? 'Wigglegram' : 'Foto'); moldura(foto(p.v, balanco(p)), 28, 20, 104, 78 - 6); escolha(['Guardar', 'Imprimir', 'Apagar'], S.op, 102); },
    album() {
      const t = T(); fundo(); topo('Álbum'); const lin = Math.max(0, Math.min(Math.ceil(S.fotos.length / 3) - 2, Math.floor(S.alb / 3) - (S.alb >= 6 ? 1 : 0)));
      if (!S.fotos.length) rotulo('Nenhuma foto ainda', 60, t.ink);
      S.fotos.forEach((p, i) => { const r = Math.floor(i / 3) - lin; if (r < 0 || r > 1) return; const x = 10 + (i % 3) * 49, y = 22 + r * 45, s = i === S.alb; moldura(foto(p.v, s ? balanco(p) : 0), x, y, 42, 32, s ? t.go : 0); if (p.w) { g.rr(x + 27, y + 23, 14, 8, 3, t.cena ? t.bar : '#ffffff'); for (let k = 0; k < 3; k++) g.ring(x + 31 + k * 3, y + 27, 3, 3, 1, t.acc); } });
      dica('Ver', 'Menu');
    },
    ver() { const p = S.fotos[S.alb], t = T(); cx.drawImage(foto(p.v, balanco(p)), 0, 0); g.rect(0, 112, W, 16, t.bar); const c = `${S.alb + 1}/${S.fotos.length}`, w = g.len(c) + 14; g.box(157 - w, 3, w, 14, 7, t.line, t.bar, t.bar2); g.txt(c, 150, 6, t.ink, 1); dica('Imprimir', 'Voltar'); },
    encaixe() {
      const t = T(), d = calm ? 6 : 6 + Math.sin(S.now / 260) * 4, tr = S.now - S.tremor < 300 ? Math.sin(S.now / 18) * 3 : 0; fundo(); topo('Imprimir');
      const [w, a2] = t.cam || ['#ffffff', '#6fc6dc'], e = t.cam ? mix(w, claro(w) < .35 ? '#ffffff' : '#10202a', .4) : '#8fb0ba', X = Math.round(42 + tr), Y = Math.round(29 - d), M = Math.round(58 + d / 2);
      /* câmera e módulo são fatias do mesmo seixo: a curva de baixo de uma é a de cima da outra */
      const canto = (i, r) => { const q = Math.min(i + .5, 75.5 - i); return q < r ? r - Math.sqrt(r * r - (r - q) ** 2) : 0; }, fatia = (x, y, cima, baixo) => { for (const o of [0, 1]) for (let i = o; i < 76 - o; i++) { const u = (i + .5) / 38 - 1, a = Math.round(y + cima(u, i)) + o, b = Math.round(y + baixo(u, i)) - o; g.rect(x + i, a, 1, b - a, o ? w : e); } };
      fatia(X, Y, (u, i) => 3 * u * u + canto(i, 9), (u, i) => 23 + 3 * u * u - canto(i, 3)); fatia(42, M, u => 3 * u * u - 3, (u, i) => 27 - canto(i, 13));
      g.rr(X + 4, Y + 7, 68, 13, 6.5, a2); g.rr(X + 7, Y + 9, 62, 9, 4.5, t.cam ? '#fffef6' : w); for (let i = 0; i < 5; i++) g.disc(X + 16 + i * 11, Y + 13.5, 3.5, '#24434e');
      g.rr(49, M + 3, 62, 20, 10, a2); g.rr(60, M + 5, 40, 16, 2, '#2a3338');
      rotulo('Encaixe a impressora', 96, S.tema === 'Vapor' ? '#33206b' : t.ink); dica('Tentar', 'Voltar');
    },
    imprime(e) {
      const t = T(), k = Math.min(1, e / (calm ? 400 : 3200)); fundo(); topo('Imprimir'); if (k !== S.papel) papel(k);
      const h = Math.round(66 * k), im = S.pic.bw || (S.pic.bw = termica(foto(S.pic.v))); g.rr(33, 92, 94, 16, 6, mix(t.low, '#10202a', .35)); cx.save(); cx.beginPath(); cx.rect(38, 18, 84, 82); cx.clip(); g.rect(39, 98 - h, 82, 70, '#ffffff'); cx.drawImage(im, 40, 101 - h); cx.restore(); g.box(33, 97, 94, 13, 6, t.line, t.bar, t.bar2); g.rr(38, 102, 84, 4, 2, t.cena ? mix(t.bar2, t.ink, .22) : t.line); g.rr(38, 102, Math.max(4, 84 * k), 4, 2, t.go);
      if (k < 1) dica('Aguarde'); else dica('Pronto!', 'Menu');
    },
    ajustes() {
      const t = T(); fundo(); topo('Ajustes'); [['Tema', S.tema], ['Velocidade do GIF', VEL[S.vel][0]], ['Grade na tela', S.grade ? 'Sim' : 'Não'], ['Cor da foto', FILTRO[S.filtro]], ['Flash', S.flash ? 'Ligado' : 'Desligado']].forEach(([n, v], i) => { const s = i === S.cfg, y = 17 + i * 19; g.box(6, y, 148, 17, 8, s ? mix(t.go, '#000000', .3) : t.line, s ? mix(t.go, '#ffffff', .5) : t.bar, s ? t.go : t.bar2); g.txt(n, 15, y + 5, s ? t.goink : t.ink); g.txt(v, 145, y + 5, s ? t.goink : t.acc, 1); });
      dica('Trocar', 'Menu');
    }
  };
  const trama = (() => { const [c, x] = sheet(2, 2); x.fillRect(0, 0, 1, 1); x.fillRect(1, 1, 1, 1); return gx.createPattern(c, 'repeat'); })();
  function desenha(now) {
    S.now = now; if (!TEMAS[S.tema]) S.tema = 'Jardim'; g.forma = T().forma || 'redondo'; if (!D[S.scr]) S.scr = 'home'; D[S.scr](now - S.t);
    if (now - S.tt < 1100) { const t = T(), w = g.len(S.toast) + 24; g.box(80 - w / 2, 54, w, 20, 9, mix(t.go, '#000000', .3), mix(t.go, '#ffffff', .45), t.go); g.txt(S.toast, 80, 60, t.goink, .5); }
  }
  const avisa = s => { S.toast = s; S.tt = S.now; }, imprime = (p, de) => { S.pic = { ...p, bw: null }; S.de = de; papel(0); vai(S.mod ? 'imprime' : 'encaixe'); };
  const abre = () => { const i = mod(S.alvo, 6); if (i < 3) vai('visor', { mode: i, cena: S.cena }); else if (i === 3) vai('album'); else if (i === 4) S.fotos.length ? imprime(S.fotos[S.alb] || S.fotos[0], 'home') : vai('album'); else vai('ajustes'); };
  const api = {
    S, desenha, TEMAS,
    /* aceita o nome do tema ou o número da skin, como '05' */
    tema(x) { const n = TEMAS[x] ? x : Object.keys(TEMAS).find(k => TEMAS[k].id === x); if (n && n !== S.tema) { S.tema = n; on.muda && on.muda(S); } return S.tema; },
    gira(d) { const s = S.scr, n = S.fotos.length; if (s === 'boot') return vai('home'); if (s === 'home') S.alvo += d; if (s === 'visor') { S.mode = mod(S.mode + d, 3); S.alvo = S.pos = S.mode; } if (s === 'ficou') S.op = mod(S.op + d, 3); if ((s === 'album' || s === 'ver') && n) S.alb = mod(S.alb + d, n); if (s === 'ajustes') S.cfg = mod(S.cfg + d, 5); on.muda && on.muda(S); },
    foto() {
      const s = S.scr; if (s === 'boot') return vai('home'); if (s === 'home') return abre(); if (s === 'visor') return vai('dispara');
      if (s === 'ficou') { if (S.op === 1) { S.fotos.unshift(S.pic); S.alb = 0; return imprime(S.pic, 'visor'); } if (S.op === 0) { S.fotos.unshift(S.pic); S.alb = 0; avisa('Guardada!'); } else avisa('Apagada'); return vai('visor', { cena: mod(S.cena + 1, 4) }); }
      if (s === 'album') return S.fotos.length && vai('ver'); if (s === 'ver') return imprime(S.fotos[S.alb], 'ver');
      if (s === 'encaixe') { if (S.mod) imprime(S.pic, S.de); else S.tremor = S.now; return; } if (s === 'imprime') { if (S.papel >= 1) { papel(0); vai(S.de); } return; }
      if (s === 'ajustes') { if (S.cfg === 0) { const L = Object.keys(TEMAS); S.tema = L[mod(L.indexOf(S.tema) + 1, L.length)]; } if (S.cfg === 1) S.vel = mod(S.vel + 1, 3); if (S.cfg === 2) S.grade = 1 - S.grade; if (S.cfg === 3) S.filtro = mod(S.filtro + 1, 3); if (S.cfg === 4) S.flash = 1 - S.flash; on.muda && on.muda(S); }
    },
    volta() { const s = S.scr; if (s === 'dispara') return; if (s === 'imprime') { if (S.papel < 1) return; papel(0); return vai('home'); } vai(s === 'ver' ? 'album' : s === 'encaixe' ? S.de : s === 'ficou' ? 'visor' : s === 'home' ? 'visor' : 'home', s === 'home' && mod(S.alvo, 6) < 3 ? { mode: mod(S.alvo, 6) } : {}); },
    vai, liga() { let u = 0; const f = n => { requestAnimationFrame(f); if (n - u < 30 || (opt.visivel && !opt.visivel())) return; u = n; if (!S.now) S.t = n; desenha(n); opt.quadro && opt.quadro(n); }; requestAnimationFrame(f); return api; }
  };
  return api;
};
})();
