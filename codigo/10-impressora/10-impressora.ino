// Teste 10: a impressora QR701 TTL.
// ANTES: com ela sozinha nos 5 V, o TX parado tem de dar perto de 3,3 V contra o GND.
// +5 V ou negativo: não ligue. Confira VH e GND no conector com o multímetro.
// Ligue com a câmera desligada. J1: 1 e 2 em 5 V, 3 e 4 em GND, 5 no GPIO 8, 6 no GPIO 3 por 1 kΩ.
// Grave com o power bank DESLIGADO. Depois tire o cabo do computador e ligue o power bank:
// a porta do computador não alimenta a impressora.
// Certo: encoder imprime um texto de teste, botão imprime a foto da CAM 3, e o ESP não reinicia.
#include <dsiCam.h>

bool temCam = false;

void estado() {
  const int p = impPapel();
  linha(3, p < 0 ? "Ela nao responde" : p ? "Sem papel" : "Impressora ok", p == 0 ? VERDE : VERMELHO);
  if (p < 0) Serial.println("Ainda assim tente imprimir: algumas nao respondem. Se sair lixo, mude IMP_BAUD em ajustes.h.");
}

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 10: impressora ==");
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 10: IMPRESSORA");
  if (esp_reset_reason() == ESP_RST_BROWNOUT) linha(1, "REINICIOU: faltou forca", VERMELHO);
  if (!ok) parou(2, "MCP23017 nao responde");
  temCam = psramFound() && camAcorda(2);
  linha(2, temCam ? "CAM 3 ok" : "Sem camera");
  impLiga();
  estado();
  linha(5, "Encoder: texto");
  linha(6, "Botao: foto");
}

void loop() {
  if (encoderApertado()) {
    linha(8, "Imprimindo texto...", AMARELO);
    Serial1.print("dsiCam\nTeste da impressora\n0123456789 ABCDEFGHIJ\n");
    static uint8_t d[48 * 24];  // xadrez: mostra ponto queimado e largura
    for (int y = 0; y < 24; y++) for (int x = 0; x < 48; x++) d[y * 48 + x] = (y / 8 + x) & 1 ? 0xFF : 0;
    impFaixa(d, 24);
    Serial1.print("\n\n\n"); Serial1.flush();
    estado();
    linha(8, "Saiu legivel? Certo!", VERDE);
  }
  if (fotoApertada()) {
    camera_fb_t *q = temCam ? camFoto(CAM_DESCARTA) : nullptr;
    if (!q) { linha(8, "Sem foto da camera", VERMELHO); return; }
    linha(8, "Imprimindo foto...", AMARELO);
    impFoto(q->buf);
    camSolta(q);
    linha(8, "Pronto", VERDE);
  }
  delay(10);
}
