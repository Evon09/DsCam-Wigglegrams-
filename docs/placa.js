/* A placa compacta da dsiCam em dados: peças, furos, ligações e fios. O 3D, a tabela e os guias saem daqui.
   Coluna 1 a 69, da esquerda para a direita, olhando pelo lado das câmeras. Linha A a O, de baixo para cima.
   Lado das câmeras: barras das câmeras e todos os fios. Lado do ESP: todo o resto. */
(() => {
const P = 2.54, COLS = 69, LINS = 15, X = c => (c - 35) * P, Z = r => 7.64 + r * P, furo = (c, r) => 'ABCDEFGHIJKLMNO'[r] + c;
const pads = [], pecas = [];
/* pino: peça, nome do pino, coluna, linha, rede */
const pino = (peca, nome, c, r, rede) => { pads.push({ peca, nome, c, r, rede: rede || null, x: X(c), z: Z(r) }); };
const peca = (id, tipo, o) => { pecas.push({ id, tipo, ...o }); };

/* câmeras: a lente do meio fica na coluna 35, uma a cada 14 furos */
const IMPAR = ['3V3', 'SCL', 'VSYNC', 'PCLK', 'D7', 'D5', 'D3', 'D1', '3V3'], PAR = ['GND', 'SDA', 'HREF', 'XCLK', 'D6', 'D4', 'D2', 'D0', 'PWDN'];
const OV = ['3V3', 'GND', 'SCL', 'SDA', 'VS', 'HS', 'PCLK', 'XCLK', 'D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'D1', 'D0', 'RESET', 'PWDN'];
for (let i = 0; i < 5; i++) {
  const c0 = 7 + 14 * i, id = 'CAM' + (i + 1); peca(id, 'camera', { c: c0, r: 11 });
  for (let k = 0; k < 9; k++) {
    const c = c0 - 4 + k, a = IMPAR[k] === 'XCLK' ? 'XCLKB' : IMPAR[k], b = PAR[k] === 'PWDN' ? 'PW' + (i + 1) : PAR[k] === 'XCLK' ? 'XCLKB' : PAR[k];
    pino(id, 2 * k + 1, c, 12, a); pino(id, 2 * k + 2, c, 11, b);
    /* furo vizinho, onde o fio entra: a solda dele encosta no pino da câmera */
    pino(id, (2 * k + 1) + "'", c, 13, a); pino(id, (2 * k + 2) + "'", c, 10, b);
  }
}
/* ESP32-S3: antena para a coluna 1, USB para a coluna 69 */
const E1 = ['3V3', '3V3', 'RST', 4, 5, 6, 7, 15, 16, 17, 18, 8, 3, 46, 9, 10, 11, 12, 13, 14, '5V', 'G'], E3 = ['G', 'TX', 'RX', 1, 2, 42, 41, 40, 39, 38, 37, 36, 35, 0, 45, 48, 47, 21, 20, 19, 'G', 'G'];
const GPIO = { 4: 'D0', 5: 'D1', 6: 'D2', 7: 'D3', 15: 'D4', 16: 'D5', 17: 'D6', 18: 'D7', 1: 'XCLK', 2: 'PCLK', 42: 'VSYNC', 41: 'HREF', 40: 'SDA', 39: 'SCL', 12: 'SCK', 11: 'MOSI', 13: 'MISO', 10: 'CS', 14: 'DC', 9: 'SDCS', 47: 'CLK', 21: 'DT', 8: 'RXD', 3: 'TXDE', 38: 'FLASH', '3V3': '3V3', '5V': '5VE', G: 'GND' };
peca('ESP', 'esp', { c: 16, r: 14, r2: 4 });
E1.forEach((n, i) => pino('ESP', n, 16 + i, 14, GPIO[n])); E3.forEach((n, i) => pino('ESP', n, 16 + i, 4, GPIO[n]));
/* MCP23017: meia-lua para a coluna 1, pino 1 em cima */
const MC = { 1: 'RST', 2: 'FOTO', 3: 'SW', 9: '3V3', 10: 'GND', 12: 'SCL', 13: 'SDA', 15: 'GND', 16: 'GND', 17: 'GND', 18: '3V3', 21: 'PW1', 22: 'PW2', 23: 'PW3', 24: 'PW4', 25: 'PW5' };
peca('MCP', 'mcp', { c: 41, r: 9, r2: 6 });
for (let p = 1; p <= 28; p++) pino('MCP', p, p < 15 ? 40 + p : 69 - p, p < 15 ? 9 : 6, MC[p]);
/* rede de resistores: o pino 1, com a bolinha, é o comum e fica do lado da coluna 69 */
peca('RN1', 'rede', { c: 41, r: 5 }); ['3V3', 'PW1', 'PW2', 'PW3', 'PW4', 'PW5', 'SDA', 'SCL', 'SDCS'].forEach((n, i) => pino('RN1', i + 1, 49 - i, 5, n));
/* soltas: [id, tipo, pinos] */
const solta = (id, tipo, o, l) => { peca(id, tipo, o); l.forEach(q => pino(id, ...q)); };
solta('R1', 'resistor', { v: '47R' }, [['1', 17, 6, 'XCLK'], ['2', 21, 6, 'XCLKB']]);
solta('R2', 'resistor', { v: '1k' }, [['1', 24, 6, 'TXDE'], ['2', 28, 6, 'TXD']]);
solta('R3', 'resistor', { v: '4k7' }, [['1', 40, 12, 'FLASH'], ['2', 44, 12, 'GND']]);
solta('D1', 'diodo', {}, [['A', 38, 5, '5V'], ['K', 38, 9, '5VE']]);
solta('C1', 'eletro', { v: '1000', d: 10, l: 16 }, [['+', 51, 2, '5V'], ['-', 51, 0, 'GND']]);
solta('C2', 'ceramico', {}, [['1', 55, 9, '3V3'], ['2', 55, 7, 'GND']]);
solta('C3', 'eletro', { v: '100', d: 6.3, l: 11 }, [['+', 4, 5, '3V3'], ['-', 4, 4, 'GND']]);
/* conectores dos módulos. Os de cima saem deitados, para fora da placa */
solta('J5V', 'borne', {}, [['5V', 40, 3, '5V'], ['GND', 42, 3, 'GND']]);
solta('JIMP', 'borne', {}, [['5V', 44, 3, '5V'], ['GND', 46, 3, 'GND']]);
const barra = (id, c, l) => solta(id, 'barra', { sai: 'z' }, l.map(([n, rede], i) => [n, c + i, 14, rede]));
barra('JBOT', 14, [['FOTO', 'FOTO'], ['GND', 'GND']]);
barra('JENC', 2, [['GND', 'GND'], ['+', '3V3'], ['SW', 'SW'], ['DT', 'DT'], ['CLK', 'CLK']]);
barra('JFLA', 39, [['S', 'FLASH'], ['5V', '5V'], ['GND', 'GND']]);
barra('JSD', 43, [['SD_CS', 'SDCS'], ['SD_MOSI', 'MOSI'], ['SD_MISO', 'MISO'], ['SD_SCK', 'SCK']]);
barra('JTELA', 48, [['VCC', '3V3'], ['GND', 'GND'], ['CS', 'CS'], ['RESET', 'RST'], ['DC', 'DC'], ['SDI', 'MOSI'], ['SCK', 'SCK'], ['LED', '3V3']]);
solta('JDAD', 'barra', { sai: 'x' }, [['RX', 26, 2, 'RXD'], ['TX', 26, 1, 'TXD']]);

/* ---------- fios: a árvore mais curta de cada rede, só com os furos onde cabe um fio ---------- */
const GROSSO = new Set(['J5V', 'JIMP', 'C1']), fios = [], pontes = [];
const serve = p => p.rede && !(/^CAM/.test(p.peca) && !String(p.nome).endsWith("'"));
const redes = [...new Set(pads.map(p => p.rede).filter(Boolean))];
/* 3V3 e GND ficam completos mesmo sem o ESP encaixado, para o teste de curtos valer na placa toda. O GND do flash vai direto à entrada */
const direto = (a, b) => a.nome === 'GND' && b.nome === 'GND' && /^(JFLA|J5V)$/.test(a.peca) && /^(JFLA|J5V)$/.test(b.peca);
for (const rede of redes) {
  const L = pads.filter(p => p.rede === rede && serve(p)), g = new Map(L.map((p, i) => [p, i])), un = (a, b) => { const x = g.get(a), y = g.get(b); for (const [k, v] of g) if (v === y) g.set(k, x); };
  const E = []; L.forEach((a, i) => L.slice(i + 1).forEach(b => E.push([direto(a, b) ? 0 : Math.hypot(a.x - b.x, a.z - b.z) + (GROSSO.has(a.peca) && GROSSO.has(b.peca) ? -8 : 0), a, b])));
  E.sort((a, b) => a[0] - b[0]);
  for (const [, a, b] of E) if (g.get(a) !== g.get(b)) {
    un(a, b);
    const perto = Math.abs(a.c - b.c) + Math.abs(a.r - b.r) === 1;
    (perto ? pontes : fios).push({ rede, a, b, grosso: GROSSO.has(a.peca) && GROSSO.has(b.peca) });
  }
}
/* caminho de cada fio pela face das câmeras: sai do furo, corre numa faixa só dele e desce no outro furo.
   As barras das câmeras ficam nas linhas L e M, então quem muda de lado passa pelos vãos entre elas */
const VAOS = [1.3, 14, 28, 42, 56, 68.7], FAIXA = {}; { let a = 0, b = 0; for (const n of ['3V3', 'SCL', 'VSYNC', 'PCLK', 'D7', 'D5', 'D3', 'D1']) FAIXA[n] = a++; for (const n of ['GND', 'SDA', 'HREF', 'XCLKB', 'D6', 'D4', 'D2', 'D0']) FAIXA[n] = b++; }
fios.forEach((f, i) => { f.i = i; });
function rota(f) {
  const { a, b } = f, n = FAIXA[f.rede], i = f.i, alto = 24.6 - (f.grosso ? 1.5 : 0.9 + (i % 6) * 0.62), cima = p => p.r >= 12, p = [];
  const zc = Z(13.45) + (n ?? i % 8) * 0.42, zb = f.grosso ? Math.max(a.z, b.z) + (f.rede === 'GND' ? -0.6 : 1.4) : Z(9.45) - (n ?? 1 + i % 7) * 0.85;
  const chega = q => [[q.x, 24.7, q.z], [q.x, alto + 0.35, q.z]], sai = q => chega(q).reverse();
  p.push(...chega(a));
  if (cima(a) && cima(b)) p.push([a.x, alto, zc], [b.x, alto, zc]);
  else if (!cima(a) && !cima(b)) {
    if (Math.abs(a.c - b.c) > 1) { const z = f.grosso ? zb : Math.abs(a.r - b.r) > 3 ? (a.z + b.z) / 2 + ((i % 5) - 2) * 0.5 : Math.min(Math.max(a.z, b.z), Z(10)) - 1.3 - (n ?? i % 5) * 0.8; p.push([a.x, alto, z], [b.x, alto, z]); }
  } else {
    const u = cima(a) ? a : b, d = cima(a) ? b : a, v = VAOS.reduce((m, c) => Math.abs(c - u.c) + Math.abs(c - d.c) < Math.abs(m - u.c) + Math.abs(m - d.c) ? c : m), x = X(v) + ((i * 7) % 11 - 5) * 0.62, q = [[u.x, alto, zc], [x, alto, zc], [x, alto, zb], [d.x, alto, zb]];
    p.push(...(u === a ? q : q.reverse()));
  }
  p.push(...sai(b));
  return p;
}
const PLACA = { rota, P, COLS, LINS, X, Z, furo, pads, pecas, fios, pontes, redes, OV, E1, E3, GPIO, MC, frente: 24.6, verso: 26.2, x0: X(1) - P / 2, x1: X(COLS) + P / 2, z0: Z(0) - P / 2, z1: Z(LINS - 1) + P / 2, prende: [[-84, 9.5], [84, 9.5]], apoia: [[-84, 9.5], [-28, 9.5], [28, 9.5], [84, 9.5]] };
globalThis.PLACA = PLACA;
})();
