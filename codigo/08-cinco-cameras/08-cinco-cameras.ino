// Teste 8: as cinco câmeras, e o primeiro wigglegram.
// Ligue a CAM 1 (PWDN no pino 21), a CAM 4 (24) e a CAM 5 (25), cada uma com 4,7 kΩ para 3V3.
// Certo: as cinco respondem. Aperte o botão: a sequência toca na tela balançando
// e as cinco fotos vão para o cartão, já alinhadas pelo que está no meio da imagem.
// Girar o encoder escolhe a câmera ao vivo, para acertar o foco de cada uma.
// Apertar o encoder amplia o meio da imagem. Foque as cinco AGORA, num texto a uns 2 metros:
// depois de fechar a caixa, a lente não gira mais.
#include <dsiCam.h>

uint16_t *wig[5];
bool tem[5], temCartao = false;
int viva = 2;
bool lupa = false;

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 8: cinco cameras ==");
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 8: 5 CAMERAS");
  if (!ok) parou(2, "MCP23017 nao responde");
  if (!psramFound()) parou(2, "Sem PSRAM (teste 1)");
  encoderLiga();
  temCartao = cartaoLiga();
  int quantas = 0;
  for (int i = 0; i < 5; i++) {
    wig[i] = (uint16_t *)ps_malloc(ML * MA * 2);
    if (!wig[i]) parou(2, "Faltou memoria");
    tem[i] = camAcorda(i);
    quantas += tem[i];
    linha(i + 2, "CAM " + String(i + 1) + (tem[i] ? ": ok" : ": nao responde"), tem[i] ? VERDE : VERMELHO);
  }
  linha(8, quantas == 5 ? "TUDO CERTO" : "Veja o PWDN das vermelhas", quantas == 5 ? VERDE : VERMELHO);
  linha(9, temCartao ? "Botao: wigglegram" : "Sem cartao, so mostra");
  if (!quantas) parou(8, "Nenhuma camera");
  while (!tem[viva]) viva = (viva + 1) % 5;
  delay(3000);
  tela.fillScreen(PRETO);
}

void wigglegram() {
  tela.fillScreen(PRETO);
  linha(4, "Nao se mexa...", AMARELO);
  camAcorda(viva);
  const bool igual = luzCopia();  // as cinco usam o brilho e as cores da que está ao vivo
  camera_fb_t *q;
  Wig w;
  uint32_t disparo = 0;
  // guarda as cinco inteiras na memória, para gravar só depois
  static uint8_t *cheia[5];
  for (int i = 0; i < 5; i++) {
    if (!tem[i]) continue;
    if (!cheia[i]) cheia[i] = (uint8_t *)ps_malloc(CBYTES);
    if (!cheia[i]) { linha(5, "Faltou memoria", VERMELHO); break; }
    const uint32_t t = millis();
    const bool acordou = camAcorda(i);
    if (acordou && igual) luzTrava();
    q = acordou ? camFoto(CAM_DESCARTA) : nullptr;
    if (acordou) luzAuto(true);
    if (!q) { linha(5, "Falhou a CAM " + String(i + 1), VERMELHO); continue; }
    memcpy(cheia[i], q->buf, CBYTES);
    camSolta(q);
    disparo += millis() - t;
    w.ordem[w.n++] = i;
  }
  camDorme();
  Serial.printf("%d fotos em %lu ms\n", w.n, (unsigned long)disparo);
  if (w.n < 2) { linha(6, "Faltaram fotos", VERMELHO); delay(2000); tela.fillScreen(PRETO); return; }
  int ref = w.ordem[w.n / 2];
  for (int k = 0; k < w.n; k++) if (w.ordem[k] == 2) ref = 2;
  linha(5, "Alinhando...");
  wigAlinha(w, cheia, wig, ref);
  if (temCartao) {
    linha(6, "Gravando no cartao...");
    if (!wigSalva(w, cheia, numeroLivre())) { linha(7, "Falhou ao gravar", VERMELHO); delay(1500); }
  }
  tela.fillScreen(PRETO);
  tela.setTextSize(1); tela.setTextColor(AMARELO); tela.setCursor(4, 120); tela.printf("%lu ms. Botao: voltar", (unsigned long)disparo);
  const int volta = 2 * w.n - 2;  // 1 2 3 4 5 4 3 2
  esqueceBotoes();
  for (int n = 0; !fotoApertada(); n++) {
    const int k = n % volta;
    tela.drawRGBBitmap(0, 0, wig[w.ordem[k < w.n ? k : volta - k]], ML, MA);
    delay(90);
  }
  tela.fillScreen(PRETO);
}

// O meio da imagem em tamanho real. Na miniatura some o detalhe, e não dá para ver o foco.
void mostraMeio(const uint8_t *f) {
  static uint16_t corte[ML * MA];
  for (int y = 0; y < MA; y++) for (int x = 0; x < ML; x++) corte[y * ML + x] = pixel(f, x + (CL - ML) / 2, y + (CA - MA) / 2);
  tela.drawRGBBitmap(0, 0, corte, ML, MA);
}

void loop() {
  int g = girou();
  if (g) do { viva = (viva + (g > 0 ? 1 : 4)) % 5; } while (!tem[viva]);
  if (encoderApertado()) lupa = !lupa;
  if (fotoApertada()) return wigglegram();
  if (!camAcorda(viva)) return;
  camera_fb_t *q = camFoto(g ? CAM_DESCARTA : 0);
  if (!q) return;
  if (lupa) mostraMeio(q->buf); else mostra(q->buf);
  camSolta(q);
  tela.setTextSize(1); tela.setTextColor(AMARELO, PRETO); tela.setCursor(4, 120); tela.printf(lupa ? "CAM %d   foco          " : "CAM %d   botao: foto", viva + 1);
}
