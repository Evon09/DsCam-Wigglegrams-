// Teste 12: tudo junto. Já dá para usar como câmera, com uma tela simples.
// Girar: troca de modo (wigglegram ou foto). Apertar o encoder: liga ou desliga o flash.
// Botão: tira a foto e salva no cartão.
// Depois da foto, botão volta e apertar o encoder imprime.
// O GIF, o álbum e o menu bonito ficam para o programa final.
#include <dsiCam.h>

uint16_t *wig[5];
uint8_t *cheia[5];
bool tem[5], temCartao = false, flash = false;
int modo = 0, meio = 2;  // modo 0: wigglegram, 1: foto

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 12: camera completa ==");
  const bool ok = mcpLiga();
  telaLiga();
  abertura();
  delay(1200);
  titulo("dsiCam");
  if (esp_reset_reason() == ESP_RST_BROWNOUT) linha(1, "REINICIOU: faltou forca", VERMELHO);
  if (!ok) parou(2, "MCP23017 nao responde");
  if (!psramFound()) parou(2, "Sem PSRAM (teste 1)");
  encoderLiga();
  temCartao = cartaoLiga();
  linha(2, temCartao ? "Cartao ok" : "Sem cartao", temCartao ? VERDE : VERMELHO);
  String t = "Cameras:"; int n = 0;
  for (int i = 0; i < 5; i++) {
    wig[i] = (uint16_t *)ps_malloc(ML * MA * 2); cheia[i] = (uint8_t *)ps_malloc(CBYTES);
    if (!wig[i] || !cheia[i]) parou(3, "Faltou memoria");
    tem[i] = camAcorda(i); n += tem[i]; t += tem[i] ? " " + String(i + 1) : String(" -");
  }
  linha(3, t, n == 5 ? VERDE : VERMELHO);
  if (!n) parou(4, "Nenhuma camera");
  while (!tem[meio]) meio = (meio + 1) % 5;
  impLiga();
  const int p = impPapel();
  linha(4, p < 0 ? "Impressora: nao vi" : p ? "Impressora: sem papel" : "Impressora ok", p == 0 ? VERDE : BRANCO);
  delay(2500);
  tela.fillScreen(PRETO);
}

void rodape(const char *t) {
  tela.fillRect(0, 120, 160, 8, tema.barra); tela.setTextSize(1); tela.setTextColor(tema.letra); tela.setCursor(4, 120); tela.print(t);
}

// Tira as fotos pedidas e devolve quantas deram certo.
int dispara(int de, int ate, int *ordem) {
  int n = 0;
  if (flash) flashAcende();  // apaga sozinho em FLASH_MAX_MS, aconteça o que acontecer
  for (int i = de; i <= ate; i++) {
    if (!tem[i] || !camAcorda(i)) continue;
    camera_fb_t *q = camFoto(flash ? CAM_DESCARTA + 1 : CAM_DESCARTA);  // com flash, espera a luz acertar
    if (!q) continue;
    memcpy(cheia[i], q->buf, CBYTES); camSolta(q);
    ordem[n++] = i;
  }
  flashApaga();
  for (int k = 0; k < n; k++) miniatura(cheia[ordem[k]], wig[ordem[k]]);
  return n;
}

void tira() {
  int ordem[5];
  rodape("Nao se mexa...");
  const uint32_t t = millis();
  const int n = modo ? dispara(meio, meio, ordem) : dispara(0, 4, ordem);
  Serial.printf("%d fotos em %lu ms\n", n, (unsigned long)(millis() - t));
  if (!n) { rodape("Falhou, tente de novo"); delay(1500); return; }
  if (temCartao) {
    rodape("Gravando...");
    const int numero = numeroLivre();
    bool ok = true;
    for (int k = 0; k < n; k++) {
      const String s = modo ? nomeFoto(numero) : nomeWig(numero, ordem[k]);
      ok &= salvaBmp(cheia[ordem[k]], s); Serial.println(s);
    }
    if (!ok) { rodape("Falhou ao gravar"); delay(1500); }
  }
  rodape("botao volta, enc imprime");
  const int volta = n > 1 ? 2 * n - 2 : 1;
  for (int k = 0; !fotoApertada(); k = (k + 1) % volta) {
    tela.drawRGBBitmap(0, 0, wig[ordem[k < n ? k : volta - k]], ML, MA);
    if (encoderApertado()) {
      rodape("Imprimindo...");  // aqui o flash já está apagado
      impFoto(cheia[ordem[n / 2]]);
      rodape("botao volta, enc imprime");
    }
    delay(90);
  }
  fotoApertada();
  girou();
}

void loop() {
  static int antes = -1;
  if (girou()) modo = !modo;
  if (encoderApertado()) flash = !flash;
  if (fotoApertada()) { tira(); antes = -1; return; }
  const int agora = modo * 2 + flash;
  if (agora != antes) { antes = agora; rodape(modo ? (flash ? "FOTO        flash" : "FOTO") : (flash ? "WIGGLEGRAM  flash" : "WIGGLEGRAM")); }
  if (!camAcorda(meio)) return;
  camera_fb_t *q = camFoto(0);
  if (!q) return;
  mostra(q->buf);
  camSolta(q);
}
