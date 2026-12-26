// Teste 2: a tela.
// Ligue: VCC e LED em 3V3, GND, SCK no 12, SDA no 11, A0 no 14, CS no 10.
// Só neste teste e no 3, o RESET da tela vai em 3V3.
// Certo: vermelho, verde, azul, e depois a tela de teste com a moldura inteira.
#include <dsiCam.h>

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 2: tela ==");
  telaLiga(mcpLiga());  // com o MCP23017 já montado, o RESET da tela é com ele

  const uint16_t cor[] = {ST77XX_RED, ST77XX_GREEN, ST77XX_BLUE, ST77XX_WHITE};
  const char *nome[] = {"VERMELHO", "VERDE", "AZUL", "BRANCO"};
  for (int i = 0; i < 4; i++) {
    tela.fillScreen(cor[i]);
    tela.setTextColor(PRETO); tela.setTextSize(2); tela.setCursor(20, 56); tela.print(nome[i]);
    Serial.printf("A tela tem de estar: %s\n", nome[i]);
    delay(1500);
  }
  tela.fillScreen(PRETO);
  tela.drawRect(0, 0, 160, 128, AMARELO);
  tela.setTextColor(BRANCO); tela.setTextSize(3); tela.setCursor(26, 24); tela.print("dsiCam");
  tela.setTextSize(1); tela.setCursor(16, 60); tela.print("Moldura amarela inteira?");
  tela.setCursor(16, 74); tela.print("Entao a tela esta certa.");
  Serial.println("Cores trocadas ou moldura cortada: mude TELA_TIPO em ajustes.h.");
}

void loop() {
  tela.fillRect(16, 98, 128, 10, PRETO);
  tela.setTextColor(VERDE); tela.setTextSize(1); tela.setCursor(16, 98);
  tela.printf("ligada ha %lu s", (unsigned long)(millis() / 1000));
  delay(1000);
}
