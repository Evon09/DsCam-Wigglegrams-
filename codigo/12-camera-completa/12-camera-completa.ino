// Teste 12: tudo junto. Já dá para usar como câmera, com uma tela simples.
// Girar: troca de modo. 5 lentes: bom de uns 2 metros para longe. 3 lentes, as do meio: bom para perto e mais rápido. Foto: uma só.
// Apertar o encoder: liga ou desliga o flash.
// Botão: tira a foto e salva no cartão.
// Depois da foto, botão volta e apertar o encoder imprime.
// O GIF, o álbum e o menu bonito ficam para o programa final.
#include <dsiCam.h>

uint16_t *wig[5];
uint8_t *cheia[5];
bool tem[5], temCartao = false, flash = false;
int modo = 0, meio = 2;
enum { CINCO, TRES, FOTO };  // modo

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

// Tira as fotos pedidas, uma câmera de cada vez: acorda, fotografa, dorme, passa para a próxima.
void dispara(int de, int ate, Wig &w) {
  const bool acordou = camAcorda(meio);
  if (flash) { flashAcende(); if (acordou) camSolta(camFoto(4)); }  // a do meio mede a luz do flash. Ele apaga sozinho em FLASH_MAX_MS
  const bool igual = ate > de && luzCopia();           // as cinco usam o brilho e as cores da do meio
  for (int i = de; i <= ate; i++) {
    if (!tem[i] || !camAcorda(i)) continue;
    if (igual) luzTrava();
    camera_fb_t *q = camFoto(CAM_DESCARTA);
    luzAuto(true);
    if (!q) continue;
    memcpy(cheia[i], q->buf, CBYTES); camSolta(q);
    w.ordem[w.n++] = i;
  }
  flashApaga(); camDorme();
}

void tira() {
  Wig w;
  rodape("Nao se mexa...");
  const uint32_t t = millis();
  if (modo == FOTO) dispara(meio, meio, w); else if (modo == TRES) dispara(1, 3, w); else dispara(0, 4, w);
  const int n = w.n;
  Serial.printf("%d fotos em %lu ms\n", n, (unsigned long)(millis() - t));
  if (!n) { rodape("Falhou, tente de novo"); delay(1500); return; }
  int ref = w.ordem[n / 2];
  for (int k = 0; k < n; k++) if (w.ordem[k] == meio) ref = meio;
  if (n > 1) rodape("Alinhando...");
  wigAlinha(w, cheia, wig, ref);
  if (temCartao) {
    rodape("Gravando...");
    const int numero = numeroLivre();
    const bool ok = modo == FOTO ? salvaBmp(cheia[ref], nomeFoto(numero)) : wigSalva(w, cheia, numero);
    if (!ok) { rodape("Falhou ao gravar"); delay(1500); }
  }
  rodape("botao volta, enc imprime");
  const int volta = n > 1 ? 2 * n - 2 : 1;
  esqueceBotoes();
  for (int k = 0; !fotoApertada(); k = (k + 1) % volta) {
    tela.drawRGBBitmap(0, 0, wig[w.ordem[k < n ? k : volta - k]], ML, MA);
    if (encoderApertado()) {
      if (impPapel() == 1) { rodape("Sem papel"); delay(1500); }
      else { rodape("Imprimindo..."); impFoto(cheia[ref]); }  // aqui o flash já está apagado
      esqueceBotoes();
      rodape("botao volta, enc imprime");
    }
    delay(90);
  }
  esqueceBotoes();
  girou();
}

void loop() {
  static int antes = -1;
  if (const int g = girou()) modo = (modo + (g > 0 ? 1 : 2)) % 3;
  if (encoderApertado()) flash = !flash;
  if (fotoApertada()) { tira(); antes = -1; return; }
  const int agora = modo * 2 + flash;
  if (agora != antes) { antes = agora; const char *nome[] = {"5 LENTES", "3 LENTES", "FOTO"}; rodape((String(nome[modo]) + (flash ? "    flash" : "")).c_str()); }
  if (!camAcorda(meio)) return;
  camera_fb_t *q = camFoto(0);
  if (!q) return;
  mostra(q->buf);
  camSolta(q);
}
