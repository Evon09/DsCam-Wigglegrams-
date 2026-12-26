// Teste 8: as cinco câmeras, e o primeiro wigglegram.
// Ligue a CAM 1 (PWDN no pino 21), a CAM 4 (24) e a CAM 5 (25), cada uma com 4,7 kΩ para 3V3.
// Certo: as cinco respondem. Aperte o botão: a sequência toca na tela balançando
// e as cinco fotos vão para o cartão.
// Girar o encoder escolhe a câmera ao vivo, para acertar o foco de cada uma.
#include <dsiCam.h>

uint16_t *wig[5];
bool tem[5], temCartao = false;
int viva = 2;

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
  const int numero = temCartao ? numeroLivre() : 0;
  camera_fb_t *q;
  int boas = 0, ordem[5];
  uint32_t disparo = 0;
  // guarda as cinco inteiras na memória, para gravar só depois
  static uint8_t *cheia[5];
  for (int i = 0; i < 5; i++) {
    if (!tem[i]) continue;
    if (!cheia[i]) cheia[i] = (uint8_t *)ps_malloc(CBYTES);
    if (!cheia[i]) { linha(5, "Faltou memoria", VERMELHO); break; }
    const uint32_t t = millis();
    if (!camAcorda(i) || !(q = camFoto(CAM_DESCARTA))) { linha(5, "Falhou a CAM " + String(i + 1), VERMELHO); continue; }
    memcpy(cheia[i], q->buf, CBYTES);
    camSolta(q);
    disparo += millis() - t;
    miniatura(cheia[i], wig[i]);
    ordem[boas++] = i;
  }
  Serial.printf("%d fotos em %lu ms\n", boas, (unsigned long)disparo);
  if (temCartao) {
    linha(6, "Gravando no cartao...");
    for (int k = 0; k < boas; k++) {
      const String n = nomeWig(numero, ordem[k]);
      if (!salvaBmp(cheia[ordem[k]], n)) linha(7, "Falhou " + n, VERMELHO);
      else Serial.println("Salvou " + n);
    }
  }
  if (boas < 2) { delay(2000); tela.fillScreen(PRETO); return; }
  tela.fillScreen(PRETO);
  tela.setTextSize(1); tela.setTextColor(AMARELO); tela.setCursor(4, 120); tela.printf("%lu ms. Botao: voltar", (unsigned long)disparo);
  const int volta = 2 * boas - 2;  // 1 2 3 4 5 4 3 2
  for (int n = 0; !fotoApertada(); n++) {
    const int k = n % volta;
    tela.drawRGBBitmap(0, 0, wig[ordem[k < boas ? k : volta - k]], ML, MA);
    delay(90);
  }
  tela.fillScreen(PRETO);
}

void loop() {
  int g = girou();
  if (g) do { viva = (viva + (g > 0 ? 1 : 4)) % 5; } while (!tem[viva]);
  if (fotoApertada()) return wigglegram();
  if (!camAcorda(viva)) return;
  camera_fb_t *q = camFoto(g ? CAM_DESCARTA : 0);
  if (!q) return;
  mostra(q->buf);
  camSolta(q);
  tela.setTextSize(1); tela.setTextColor(AMARELO, PRETO); tela.setCursor(4, 120); tela.printf("CAM %d   botao: foto", viva + 1);
}
