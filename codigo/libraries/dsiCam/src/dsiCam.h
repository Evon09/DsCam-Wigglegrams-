// Funções comuns da dsiCam. Os testes incluem só este arquivo.
#pragma once
#include <Arduino.h>
#include <Wire.h>
#include <SPI.h>
#include <SD.h>
#include <Adafruit_GFX.h>
#include <esp_camera.h>
#include <esp_timer.h>
#include "ajustes.h"
#include "temas_tela.h"
#if TELA_GRANDE
#include <Adafruit_ILI9341.h>
#else
#include <Adafruit_ST7735.h>
#endif

// ===================== Pinos (iguais aos do circuito) =====================
enum { P_SDA = 40, P_SCL = 39 };                                     // câmeras e MCP23017
enum { P_SCK = 12, P_MOSI = 11, P_MISO = 13, P_CS = 10, P_A0 = 14, P_SD_CS = 9 };
enum { P_ENC_CLK = 47, P_ENC_DT = 21 };
enum { P_IMP_RX = 8, P_IMP_TX = 3 };                                 // 8 vai no RX da impressora, 3 vem do TX
enum { P_D0 = 4, P_D1 = 5, P_D2 = 6, P_D3 = 7, P_D4 = 15, P_D5 = 16, P_D6 = 17, P_D7 = 18 };
enum { P_XCLK = 1, P_PCLK = 2, P_VSYNC = 42, P_HREF = 41 };

// ===================== MCP23017 =====================
// Lado A: pinos 21 a 25, PWDN da CAM 1 à CAM 5 (alto = dormindo).
// Lado B: pino 1 RESET da tela, pino 2 botão de foto, pino 3 apertar do encoder, pino 4 flash.
static const uint8_t MCP = 0x20;
enum { B_TELA = 0x01, B_FOTO = 0x02, B_ENC = 0x04, B_FLASH = 0x08 };
static uint8_t mcpB = B_TELA;
static SemaphoreHandle_t mcpTrava = nullptr;

inline bool i2cEscreve(uint8_t quem, uint8_t reg, uint8_t v) {
  Wire.beginTransmission(quem); Wire.write(reg); Wire.write(v);
  return Wire.endTransmission() == 0;
}
inline int i2cLe(uint8_t quem, uint8_t reg) {  // -1 se ninguém responde
  Wire.beginTransmission(quem); Wire.write(reg);
  if (Wire.endTransmission() != 0) return -1;
  if (Wire.requestFrom(quem, (uint8_t)1) != 1) return -1;
  return Wire.read();
}
inline void mcpSaidaB(uint8_t bit, bool alto) {
  if (!mcpTrava) return;
  xSemaphoreTake(mcpTrava, portMAX_DELAY);
  if (alto) mcpB |= bit; else mcpB &= ~bit;
  i2cEscreve(MCP, 0x15, mcpB);
  xSemaphoreGive(mcpTrava);
}
// Começa sempre com o flash apagado e as cinco câmeras dormindo.
inline bool mcpLiga() {
  if (!mcpTrava) mcpTrava = xSemaphoreCreateMutex();
  Wire.begin(P_SDA, P_SCL);
  bool ok = i2cEscreve(MCP, 0x15, mcpB);   // saídas do lado B, antes de virar saída
  ok &= i2cEscreve(MCP, 0x14, 0xFF);       // PWDN alto
  ok &= i2cEscreve(MCP, 0x0D, B_FOTO | B_ENC);
  ok &= i2cEscreve(MCP, 0x01, B_FOTO | B_ENC);
  ok &= i2cEscreve(MCP, 0x00, 0x00);
  return ok;
}

// ===================== Botões =====================
// true uma vez a cada aperto.
inline bool apertou(uint8_t bit) {
  static uint8_t antes = B_FOTO | B_ENC; static uint32_t quando[2] = {0, 0};
  const int v = i2cLe(MCP, 0x13); if (v < 0) return false;
  const int k = bit == B_FOTO ? 0 : 1; const bool solto = v & bit, era = antes & bit;
  if (solto == era || millis() - quando[k] < 30) return false;
  quando[k] = millis(); if (solto) antes |= bit; else antes &= ~bit;
  return !solto;
}
inline bool fotoApertada() { return apertou(B_FOTO); }
inline bool encoderApertado() { return apertou(B_ENC); }

// ===================== Encoder =====================
static volatile int encConta = 0;
static volatile uint8_t encEstado = 0;
static void IRAM_ATTR encMuda() {
  static const int8_t T[16] = {0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0};
  encEstado = ((encEstado << 2) | (digitalRead(P_ENC_CLK) << 1) | digitalRead(P_ENC_DT)) & 15;
  encConta = encConta + T[encEstado];
}
inline void encoderLiga() {
  pinMode(P_ENC_CLK, INPUT_PULLUP); pinMode(P_ENC_DT, INPUT_PULLUP);
  encEstado = (digitalRead(P_ENC_CLK) << 1) | digitalRead(P_ENC_DT);
  attachInterrupt(digitalPinToInterrupt(P_ENC_CLK), encMuda, CHANGE);
  attachInterrupt(digitalPinToInterrupt(P_ENC_DT), encMuda, CHANGE);
}
// Quantos cliques girou desde a última vez.
inline int girou() {
  static int sobra = 0;
  noInterrupts(); sobra += encConta; encConta = 0; interrupts();
  const int n = sobra / ENC_PASSOS; sobra -= n * ENC_PASSOS;
  return ENC_INVERTE ? -n : n;
}

// ===================== Tela =====================
#if TELA_GRANDE
// Os testes desenham em 160 x 128. Esta classe estica tudo para os 320 x 240 da tela de 2,8".
class TelaGrande : public Adafruit_GFX {
  static const int L2 = 320, A2 = 240;
  Adafruit_ILI9341 d;
  static int cy(int y) { return y * A2 / 128; }
public:
  TelaGrande() : Adafruit_GFX(160, 128), d(&SPI, P_A0, P_CS, -1) {}
  void liga() { d.begin(TELA_MHZ * 1000000UL); }
  void setRotation(uint8_t r) override { d.setRotation(r); }
  void drawPixel(int16_t x, int16_t y, uint16_t c) override { fillRect(x, y, 1, 1, c); }
  void drawFastHLine(int16_t x, int16_t y, int16_t w, uint16_t c) override { fillRect(x, y, w, 1, c); }
  void drawFastVLine(int16_t x, int16_t y, int16_t h, uint16_t c) override { fillRect(x, y, 1, h, c); }
  void writeFastHLine(int16_t x, int16_t y, int16_t w, uint16_t c) override { fillRect(x, y, w, 1, c); }
  void writeFastVLine(int16_t x, int16_t y, int16_t h, uint16_t c) override { fillRect(x, y, 1, h, c); }
  void writeFillRect(int16_t x, int16_t y, int16_t w, int16_t h, uint16_t c) override { fillRect(x, y, w, h, c); }
  void fillScreen(uint16_t c) override { d.fillScreen(c); }
  void fillRect(int16_t x, int16_t y, int16_t w, int16_t h, uint16_t c) override {
    if (x < 0) { w += x; x = 0; }
    if (y < 0) { h += y; y = 0; }
    if (x + w > 160) w = 160 - x;
    if (y + h > 128) h = 128 - y;
    if (w > 0 && h > 0) d.fillRect(x * 2, cy(y), w * 2, cy(y + h) - cy(y), c);
  }
  // Só para imagens que cabem inteiras na tela.
  void drawRGBBitmap(int16_t x, int16_t y, uint16_t *p, int16_t w, int16_t h) {
    if (x < 0 || y < 0 || x + w > 160 || y + h > 128) return;
    static uint16_t l[L2]; const int y0 = cy(y), y1 = cy(y + h);
    d.startWrite(); d.setAddrWindow(x * 2, y0, w * 2, y1 - y0);
    for (int v = 0; v < h; v++) {
      for (int u = 0; u < w; u++) l[u * 2] = l[u * 2 + 1] = p[v * w + u];
      for (int k = cy(y + v); k < cy(y + v + 1); k++) d.writePixels(l, w * 2);
    }
    d.endWrite();
  }
};
static TelaGrande tela;
#else
static Adafruit_ST7735 tela(&SPI, P_CS, P_A0, -1);
#endif
enum : uint16_t { BRANCO = 0xFFFF, PRETO = 0, VERDE = 0x07E0, VERMELHO = 0xF800, AMARELO = 0xFFE0, AZUL = 0x5D9F };

inline void spiLiga() {
  static bool ja = false; if (ja) return; ja = true;
  pinMode(P_SD_CS, OUTPUT); digitalWrite(P_SD_CS, HIGH);  // o cartão fica quieto
  pinMode(P_CS, OUTPUT); digitalWrite(P_CS, HIGH);
  SPI.begin(P_SCK, P_MISO, P_MOSI);
}
// pelaMcp: o RESET da tela está no pino 1 do MCP23017. Antes disso ele fica em 3V3.
inline void telaLiga(bool pelaMcp = true) {
  spiLiga();
  if (pelaMcp) { mcpSaidaB(B_TELA, false); delay(20); mcpSaidaB(B_TELA, true); delay(150); }
#if TELA_GRANDE
  tela.liga();
#else
  tela.initR(TELA_TIPO); tela.setSPISpeed(TELA_MHZ * 1000000UL);
#endif
  tela.setRotation(TELA_ROTACAO); tela.fillScreen(PRETO); tela.setTextWrap(false);
}
// Escreve na linha n (0 a 9), também no monitor serial. A tela não tem acentos.
inline void linha(int n, const String &t, uint16_t cor = BRANCO) {
  tela.fillRect(0, n * 12 + 4, 160, 12, PRETO); tela.setTextColor(cor); tela.setTextSize(1);
  tela.setCursor(4, n * 12 + 6); tela.print(t); Serial.println(t);
}
// ---- Tema ----
static_assert(TEMA >= 0 && TEMA < QUANTOS_TEMAS, "TEMA em ajustes.h vai de 0 a 26");
static const CoresTema &tema = TEMAS_TELA[TEMA];
inline uint16_t mistura(uint16_t a, uint16_t b, int k, int n) {  // k de 0 a n
  auto m = [&](int sobe, int mascara) { const int x = a >> sobe & mascara, y = b >> sobe & mascara; return (x + (y - x) * k / n) << sobe; };
  return m(11, 31) | m(5, 63) | m(0, 31);
}
// Abertura com as cores do tema: as cinco lentes e o nome.
inline void abertura() {
  for (int y = 0; y < 128; y++) tela.fillRect(0, y, 160, 1, mistura(tema.ceu, tema.chao, y, 127));
  tela.fillRoundRect(4, 36, 152, 40, 16, tema.linha); tela.fillRoundRect(5, 37, 150, 38, 15, tema.barra);
  for (int i = 0; i < 5; i++) {
    const int x = 22 + i * 29; const uint16_t c = i == 2 ? tema.escolhido : tema.destaque;
    tela.fillCircle(x, 56, 12, c); tela.fillCircle(x, 56, 8, tema.barra); tela.fillCircle(x, 56, 4, c); delay(120);
  }
  tela.fillRoundRect(36, 84, 88, 24, 5, tema.linha); tela.fillRoundRect(37, 85, 86, 22, 4, tema.barra);
  tela.setTextColor(tema.letra); tela.setTextSize(2); tela.setCursor(44, 89); tela.print("dsiCam"); tela.setTextSize(1);
}
inline void titulo(const char *t) { tela.fillScreen(PRETO); linha(0, t, AMARELO); }
[[noreturn]] inline void parou(int n, const char *t) {
  linha(n, t, VERMELHO); Serial.println("Parei aqui. Corrija e aperte RST na placa."); for (;;) delay(1000);
}

// ===================== Cartão =====================
inline bool cartaoLiga() { spiLiga(); return SD.begin(P_SD_CS, SPI, CARTAO_MHZ * 1000000UL); }
// Próximo número livre no cartão, para nunca gravar por cima de uma foto.
// Foto solta: /FOTO0001.BMP. Wigglegram: /W0001-1.BMP a /W0001-5.BMP, uma por câmera.
inline String nomeFoto(int n) { char b[24]; snprintf(b, sizeof b, "/FOTO%04d.BMP", n); return b; }
inline String nomeWig(int n, int cam) { char b[24]; snprintf(b, sizeof b, "/W%04d-%d.BMP", n, cam + 1); return b; }
inline int numeroLivre() {
  static int n = 0;
  for (;;) {
    n++; bool usado = SD.exists(nomeFoto(n)); for (int c = 0; c < 5 && !usado; c++) usado = SD.exists(nomeWig(n, c));
    if (!usado) return n;
  }
}

// ===================== Câmeras =====================
static const uint8_t OV = 0x21;
static const int CL = 640, CA = 480, ML = 160, MA = 120;  // foto e miniatura
static const size_t CBYTES = (size_t)CL * CA * 2;
static bool camLigada = false, camPronta[5];
static int camReg12[5], camAtual = -1;
static uint16_t *mini = nullptr;  // miniatura de 160 x 120

inline void camDorme() { i2cEscreve(MCP, 0x14, 0xFF); camAtual = -1; }
inline void camVelocidade(bool rapida) { i2cEscreve(OV, 0x6B, rapida ? 0x4A : 0x0A); }  // liga ou não o PLL
inline void camAjusta(int i) {
  sensor_t *s = esp_camera_sensor_get();
  s->set_hmirror(s, CAM_ESPELHA); s->set_vflip(s, CAM_VIRA); camVelocidade(CAM_RAPIDA);
  camReg12[i] = i2cLe(OV, 0x12); camPronta[i] = true;
}
// Acorda só a câmera i (0 a 4) e deixa pronta. false: ela não respondeu.
inline bool camAcorda(int i) {
  if (camAtual == i) return true;
  camDorme(); delay(2);
  i2cEscreve(MCP, 0x14, (uint8_t)~(1 << i)); delay(10);
  if (!camLigada) {
    camera_config_t c = {};
    c.ledc_channel = LEDC_CHANNEL_0; c.ledc_timer = LEDC_TIMER_0;
    c.pin_d0 = P_D0; c.pin_d1 = P_D1; c.pin_d2 = P_D2; c.pin_d3 = P_D3;
    c.pin_d4 = P_D4; c.pin_d5 = P_D5; c.pin_d6 = P_D6; c.pin_d7 = P_D7;
    c.pin_xclk = P_XCLK; c.pin_pclk = P_PCLK; c.pin_vsync = P_VSYNC; c.pin_href = P_HREF;
    c.pin_sccb_sda = -1; c.pin_sccb_scl = -1; c.sccb_i2c_port = 0;  // usa o mesmo I2C do MCP23017
    c.pin_pwdn = -1; c.pin_reset = -1; c.xclk_freq_hz = CAM_XCLK_MHZ * 1000000;
    c.pixel_format = PIXFORMAT_RGB565; c.frame_size = FRAMESIZE_VGA; c.jpeg_quality = 12;
    c.fb_count = 1; c.fb_location = CAMERA_FB_IN_PSRAM; c.grab_mode = CAMERA_GRAB_WHEN_EMPTY;
    if (esp_camera_init(&c) != ESP_OK) { camDorme(); return false; }
    camLigada = true; camAjusta(i);
  } else {
    if (i2cLe(OV, 0x0A) != 0x76) { camDorme(); return false; }
    if (!camPronta[i] || i2cLe(OV, 0x12) != camReg12[i]) {  // primeira vez, ou esqueceu os ajustes
      sensor_t *s = esp_camera_sensor_get();
      if (s->reset(s) != 0 || s->set_framesize(s, FRAMESIZE_VGA) != 0 || s->set_pixformat(s, PIXFORMAT_RGB565) != 0) { camDorme(); return false; }
      camAjusta(i);
    }
  }
  camAtual = i; return true;
}
// Pega um quadro novo, jogando fora os primeiros. Devolva com camSolta().
inline camera_fb_t *camFoto(int descarta) {
  if (!camLigada) return nullptr;
  camera_fb_t *q = esp_camera_fb_get();
  while (q && descarta-- > 0) { esp_camera_fb_return(q); q = esp_camera_fb_get(); }
  return q;
}
inline void camSolta(camera_fb_t *q) { if (q) esp_camera_fb_return(q); }

inline uint16_t pixel(const uint8_t *f, int x, int y) {  // RGB565
  const uint8_t *p = f + ((size_t)y * CL + x) * 2;
  return CAM_TROCA_BYTES ? (p[1] << 8 | p[0]) : (p[0] << 8 | p[1]);
}
inline void miniatura(const uint8_t *f, uint16_t *m) {
  for (int y = 0; y < MA; y++) for (int x = 0; x < ML; x++) *m++ = pixel(f, x * 4 + 2, y * 4 + 2);
}
inline void mostra(const uint8_t *f) {
  if (!mini) mini = (uint16_t *)ps_malloc(ML * MA * 2);
  if (!mini) return;
  miniatura(f, mini); tela.drawRGBBitmap(0, 0, mini, ML, MA);
}
// Fios de dados que não mudaram no quadro inteiro: bit 0 é D0, bit 7 é D7. 0 é o certo.
inline uint8_t fiosParados(const uint8_t *f) {
  uint8_t um = 0, zero = 0; for (size_t i = 0; i < CBYTES; i += 7) { um |= f[i]; zero |= ~f[i]; }
  return ~(um & zero);
}
inline String nomeFios(uint8_t m) { String s; for (int i = 0; i < 8; i++) if (m >> i & 1) s += " D" + String(i); return s; }

inline bool salvaBmp(const uint8_t *f, const String &nome) {
  File a = SD.open(nome, FILE_WRITE); if (!a) return false;
  const uint32_t dados = CL * 3 * CA, tudo = dados + 54; uint8_t c[54] = {'B', 'M'};
  auto p4 = [&](int i, uint32_t v) { for (int k = 0; k < 4; k++) c[i + k] = v >> (8 * k); };
  p4(2, tudo); p4(10, 54); p4(14, 40); p4(18, CL); p4(22, CA); c[26] = 1; c[28] = 24; p4(34, dados);
  bool ok = a.write(c, 54) == 54; static uint8_t l[CL * 3];
  for (int y = CA - 1; y >= 0 && ok; y--) {
    for (int x = 0; x < CL; x++) {
      const uint16_t v = pixel(f, x, y);
      l[x * 3] = (v & 31) << 3; l[x * 3 + 1] = (v >> 5 & 63) << 2; l[x * 3 + 2] = (v >> 11) << 3;
    }
    ok = a.write(l, sizeof l) == sizeof l;
  }
  a.close(); return ok;
}

// ===================== Flash =====================
static esp_timer_handle_t flashTempo = nullptr;
inline void flashApaga() { mcpSaidaB(B_FLASH, false); }
// Um relógio à parte apaga o flash mesmo que o programa trave no meio da foto.
inline void flashAcende() {
  if (!flashTempo) {
    esp_timer_create_args_t a = {}; a.callback = [](void *) { flashApaga(); }; a.name = "flash";
    if (esp_timer_create(&a, &flashTempo) != ESP_OK) return;
  }
  esp_timer_stop(flashTempo);
  if (esp_timer_start_once(flashTempo, FLASH_MAX_MS * 1000ULL) == ESP_OK) mcpSaidaB(B_FLASH, true);
}

// ===================== Impressora =====================
inline void impLiga() {
  Serial1.begin(IMP_BAUD, SERIAL_8N1, P_IMP_TX, P_IMP_RX); delay(300);
  const uint8_t c[] = {0x1B, '@', 0x1B, '7', 7, IMP_CALOR, 2}; Serial1.write(c, sizeof c); Serial1.flush(); delay(50);
}
// -1: não respondeu. 0: tem papel. 1: sem papel.
inline int impPapel() {
  while (Serial1.available()) Serial1.read();
  const uint8_t c[] = {0x1B, 'v', 0}; Serial1.write(c, 3); Serial1.flush();
  const uint32_t t = millis(); while (!Serial1.available() && millis() - t < 500) delay(5);
  if (!Serial1.available()) return -1;
  const int r = Serial1.read(); Serial.printf("Resposta da impressora: 0x%02X\n", r); return r & 0x04 ? 1 : 0;
}
inline void impFaixa(const uint8_t *d, int linhas) {  // 384 pontos de largura
  const uint8_t c[] = {0x1D, 'v', '0', 0, 48, 0, (uint8_t)linhas, 0}; Serial1.write(c, sizeof c); Serial1.write(d, 48 * linhas); Serial1.flush();
}
// Foto em 384 x 288, em pontinhos. Leva uns 15 segundos em 9600.
inline bool impFoto(const uint8_t *f) {
  static int16_t e[2][386]; static uint8_t d[48 * 24]; memset(e, 0, sizeof e); memset(d, 0, sizeof d);
  for (int y = 0; y < 288; y++) {
    int16_t *a = e[y & 1], *b = e[~y & 1]; memset(b, 0, sizeof e[0]);
    for (int x = 0; x < 384; x++) {
      const uint16_t v = pixel(f, x * 5 / 3, y * 5 / 3);
      const int cinza = ((v >> 11) * 8 * 77 + (v >> 5 & 63) * 4 * 150 + (v & 31) * 8 * 29) >> 8;
      const int s = cinza + a[x + 1], erro = s < 128 ? s : s - 255;
      if (s < 128) d[(y % 24) * 48 + x / 8] |= 0x80 >> (x & 7);
      a[x + 2] += erro * 7 / 16; b[x] += erro * 3 / 16; b[x + 1] += erro * 5 / 16; if (x < 383) b[x + 2] += erro / 16;
    }
    if (y % 24 == 23) { impFaixa(d, 24); memset(d, 0, sizeof d); }
  }
  Serial1.write("\n\n\n"); Serial1.flush(); return true;
}
