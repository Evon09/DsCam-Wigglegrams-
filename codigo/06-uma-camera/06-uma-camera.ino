// Teste 6: a primeira câmera, a CAM 3, no meio.
// Ligue os 12 fios de imagem, SDA, SCL, 3V3 (pinos 1 e 17), GND,
// e o PWDN dela no pino 23 do MCP23017, com 4,7 kΩ para 3V3.
// Certo: a imagem aparece ao vivo. Gire o anel da lente até ficar nítida.
// Botão: salva a foto no cartão. Apertar o encoder: barras coloridas, para achar fio trocado.
#include <dsiCam.h>

const int CAM = 2;  // 0 é a CAM 1, 2 é a CAM 3
bool temCartao = false, barras = false;

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 6: uma camera ==");
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 6: CAMERA");
  if (!ok) parou(2, "MCP23017 nao responde");
  if (!psramFound()) parou(2, "Sem PSRAM (teste 1)");
  temCartao = cartaoLiga();
  linha(2, temCartao ? "Cartao ok" : "Sem cartao");
  if (!camAcorda(CAM)) {
    Serial.println("Confira SDA, SCL, XCLK no GPIO 1, 3V3, GND, RESET em 3V3 e o PWDN.");
    parou(3, "A camera nao responde");
  }
  linha(3, "Camera respondeu", VERDE);
}

void loop() {
  static uint32_t conta = 0, desde = millis();
  camera_fb_t *q = camFoto(0);
  if (!q) {
    linha(5, "Sem imagem: veja PCLK,", VERMELHO);
    linha(6, "VSYNC, HREF e D0 a D7", VERMELHO);
    return;
  }
  mostra(q->buf);
  conta++;

  if (fotoApertada()) {
    const String nome = nomeFoto(temCartao ? numeroLivre() : 0);
    const bool ok = temCartao && salvaBmp(q->buf, nome);
    linha(9, ok ? "Salvou " + nome : String("Nao salvou"), ok ? VERDE : VERMELHO);
    delay(1200);
    tela.fillRect(0, 108, 160, 20, PRETO);
  }
  if (millis() - desde > 3000) {
    const uint8_t p = fiosParados(q->buf);
    Serial.printf("%.1f quadros por segundo.", conta * 1000.0 / (millis() - desde));
    if (p) Serial.printf(" Fios sem sinal:%s", nomeFios(p).c_str());
    Serial.println();
    tela.fillRect(0, 120, 160, 8, PRETO);
    tela.setTextSize(1); tela.setCursor(4, 120); tela.setTextColor(p ? VERMELHO : VERDE);
    tela.print(p ? "Parados:" + nomeFios(p) : String("Imagem chegando"));
    conta = 0; desde = millis();
  }
  camSolta(q);

  if (encoderApertado()) {
    barras = !barras;
    sensor_t *s = esp_camera_sensor_get();
    s->set_colorbar(s, barras);
    Serial.println(barras ? "Barras: 8 faixas retas e limpas quer dizer que os fios estao certos." : "Imagem normal.");
  }
}
