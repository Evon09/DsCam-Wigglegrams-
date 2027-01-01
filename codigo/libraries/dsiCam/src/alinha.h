// Alinha as fotos do wigglegram. Só contas, sem nada do ESP: dá para testar no computador.
//
// As câmeras nunca ficam perfeitamente paralelas, e cada uma vê o assunto num lugar. Sem alinhar, a foto só anda para o lado.
// Aqui cada foto é deslizada até o MEIO dela bater com o meio da foto de referência. O assunto fica parado e o resto balança.
#pragma once
#include <stdint.h>
#include <stdlib.h>

static const int FL = 640, FA = 480;     // foto
static const int PL = 160, PA = 120;     // versão pequena, em cinza, para procurar depressa
struct Ajuste { int x = 0, y = 0; bool ok = false; };           // quanto deslizar, em pontos da foto. ok: tem certeza
struct Corte { int x = 0, y = 0, l = FL, a = FA; };              // pedaço que existe em todas as fotos

inline int cinzaDe(uint16_t v) { return ((v >> 11) * 8 * 77 + (v >> 5 & 63) * 4 * 150 + (v & 31) * 8 * 29) >> 8; }

template <class F> void reduz(F foto, uint8_t *m) {  // média de 4 pontos em cada 4 x 4
  for (int y = 0; y < PA; y++) for (int x = 0; x < PL; x++)
    *m++ = (cinzaDe(foto(x * 4, y * 4)) + cinzaDe(foto(x * 4 + 2, y * 4)) + cinzaDe(foto(x * 4, y * 4 + 2)) + cinzaDe(foto(x * 4 + 2, y * 4 + 2))) >> 2;
}

// Diferença média entre dois pedaços, sem contar se um está mais claro que o outro. Em 1/16 de tom.
template <class A, class B> int diferenca(A a, B b, int x0, int y0, int l, int h, int passo, int dx, int dy) {
  int32_t s = 0, n = 0;
  for (int y = y0; y < y0 + h; y += passo) for (int x = x0; x < x0 + l; x += passo) { s += b(x + dx, y + dy) - a(x, y); n++; }
  const int32_t m = s / n; int32_t d = 0;
  for (int y = y0; y < y0 + h; y += passo) for (int x = x0; x < x0 + l; x += passo) d += abs(b(x + dx, y + dy) - a(x, y) - m);
  return d * 16 / n;
}

// Procura onde o pedaço de a aparece em b. Primeiro na versão pequena, depois ponto a ponto na foto.
// x0, y0, l, h: pedaço, em pontos da versão pequena. c: por onde começar. ax, ay: quanto procurar para cada lado, também nela.
// passo: olha um ponto sim, outros não, para não demorar.
template <class A, class B> Ajuste procura(A a, B b, const uint8_t *ma, const uint8_t *mb, int x0, int y0, int l, int h, Ajuste c, int ax, int ay, int passo) {
  const auto pa = [&](int x, int y) { return (int)ma[y * PL + x]; }; const auto pb = [&](int x, int y) { return (int)mb[y * PL + x]; };
  const int cx = c.x / 4, cy = c.y / 4; int melhor = 1 << 30, bx = cx, by = cy, quantos = 0; int64_t soma = 0;
  for (int dy = cy - ay; dy <= cy + ay; dy++) for (int dx = cx - ax; dx <= cx + ax; dx++) {
    if (x0 + dx < 0 || y0 + dy < 0 || x0 + dx + l > PL || y0 + dy + h > PA) continue;
    const int d = diferenca(pa, pb, x0, y0, l, h, passo, dx, dy); soma += d; quantos++;
    if (d < melhor) { melhor = d; bx = dx; by = dy; }
  }
  // Certeza: o melhor lugar tem de ser bem melhor que a média. Parede lisa ou foto escura não passam.
  Ajuste r; r.ok = quantos && melhor * 100 < soma / quantos * 70 && soma / quantos > 3 * 16;
  const auto fa = [&](int x, int y) { return cinzaDe(a(x, y)); };
  const auto fb = [&](int x, int y) { return x < 0 || y < 0 || x >= FL || y >= FA ? 0 : cinzaDe(b(x, y)); };
  bx *= 4; by *= 4; melhor = 1 << 30;
  for (int p = 2; p; p--) {
    const int ox = bx, oy = by, al = p == 2 ? 4 : 1;
    for (int dy = oy - al; dy <= oy + al; dy += p) for (int dx = ox - al; dx <= ox + al; dx += p) {
      const int d = diferenca(fa, fb, x0 * 4, y0 * 4, l * 4, h * 4, 4, dx, dy);
      if (d < melhor) { melhor = d; bx = dx; by = dy; }
    }
  }
  r.x = bx; r.y = by; return r;
}

// Acha quanto deslizar a foto b para o meio dela bater com o da foto a. ma e mb: as duas já passadas por reduz().
template <class A, class B> Ajuste alinha(A a, B b, const uint8_t *ma, const uint8_t *mb) {
  Ajuste r = procura(a, b, ma, mb, 52, 32, 56, 56, Ajuste(), 49, 20, 3);
  if (!r.ok) return r;
  // Assunto pequeno: o pedaço acima pega também o fundo. Confere só o miolo da foto, ali por perto.
  const Ajuste m = procura(a, b, ma, mb, 67, 44, 26, 32, r, 9, 1, 2);
  if (m.ok && abs(m.y - r.y) <= 4) r.x = m.x;
  return r;
}

// Ponto (x, y) do quadro comum, lido na foto já no lugar.
template <class F> inline uint16_t noLugar(F foto, const Ajuste &j, int x, int y) {
  const int u = x + j.x, v = y + j.y;
  return foto(u < 0 ? 0 : u >= FL ? FL - 1 : u, v < 0 ? 0 : v >= FA ? FA - 1 : v);
}
// O maior pedaço 4:3 que aparece em todas. l sai múltiplo de 4. Menor que metade da foto: alguma coisa deu errado, e devolve false.
inline bool cortaComum(const Ajuste *j, int n, Corte &c) {
  int e = 0, d = FL, t = 0, b = FA;
  for (int i = 0; i < n; i++) {
    if (-j[i].x > e) e = -j[i].x;
    if (FL - j[i].x < d) d = FL - j[i].x;
    if (-j[i].y > t) t = -j[i].y;
    if (FA - j[i].y < b) b = FA - j[i].y;
  }
  int l = d - e, a = b - t;
  if (l * 3 > a * 4) l = a * 4 / 3;
  l &= ~3; a = l * 3 / 4;
  if (l < FL / 2) return false;
  // perto do centro da foto, para o assunto não sair do meio
  int x = (FL - l) / 2, y = (FA - a) / 2;
  if (x < e) x = e;
  if (x > d - l) x = d - l;
  if (y < t) y = t;
  if (y > b - a) y = b - a;
  c.x = x; c.y = y; c.l = l; c.a = a; return true;
}
