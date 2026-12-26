// Teste 11: o flash.
// Ligue o pino 4 do MCP23017 no pino 1 do J3, com 4,7 kΩ dali para o GND. 5 V no meio, GND no 3.
// Antes de encaixar, confira com o multímetro: 5 V no meio e 0 V no pino 1.
// Grave com o power bank DESLIGADO. Depois tire o cabo do computador e ligue o power bank.
// Não olhe direto para o LED.
// Certo: cada aperto dá meio segundo de luz forte, ele apaga sozinho e o ESP não reinicia.
#include <dsiCam.h>

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 11: flash ==");
  const bool ok = mcpLiga();  // já começa com o flash apagado
  telaLiga();
  titulo("TESTE 11: FLASH");
  if (esp_reset_reason() == ESP_RST_BROWNOUT) linha(1, "REINICIOU: faltou forca", VERMELHO);
  if (!ok) parou(2, "MCP23017 nao responde");
  linha(3, "Agora: apagado?");
  linha(4, "Botao: meio segundo");
}

void loop() {
  static int n = 0;
  if (fotoApertada()) {
    linha(6, "ACESO", AMARELO);
    flashAcende();
    delay(500);
    flashApaga();
    linha(6, "Apagado. Vezes: " + String(++n), VERDE);
    linha(8, "Fraco? O S quer 5 V");
    delay(2000);  // descanso para o LED não esquentar
    fotoApertada();
  }
  delay(10);
}
