// Teste 1: só o ESP32-S3, sem nada ligado nele.
// Certo: o LED da placa troca de cor e o monitor serial mostra 8 MB de PSRAM.
// Placa: ESP32S3 Dev Module. PSRAM: OPI PSRAM. Flash Size: 16MB. Porta UART. Monitor em 115200.

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 1: ESP32-S3 ==");
}

void loop() {
  static int n = 0;
  const uint8_t cor[4][3] = {{40, 0, 0}, {0, 40, 0}, {0, 0, 40}, {0, 0, 0}};
  // O LED fica no GPIO 48 ou no 38, depende da versão da placa. Acende os dois.
  rgbLedWrite(48, cor[n % 4][0], cor[n % 4][1], cor[n % 4][2]);
  rgbLedWrite(38, cor[n % 4][0], cor[n % 4][1], cor[n % 4][2]);

  if (n % 5 == 0) {
    const float ps = ESP.getPsramSize() / 1048576.0, fl = ESP.getFlashChipSize() / 1048576.0;
    Serial.printf("Chip %s, %d nucleos, %lu MHz\n", ESP.getChipModel(), ESP.getChipCores(), (unsigned long)ESP.getCpuFreqMHz());
    Serial.printf("Flash: %.0f MB   PSRAM: %.1f MB\n", fl, ps);
    if (ps < 7) Serial.println("ERRO: sem os 8 MB de PSRAM. No menu Ferramentas, ponha PSRAM em \"OPI PSRAM\".");
    else Serial.println("TUDO CERTO. Pode ir para o teste 2.\n");
  }
  n++;
  delay(1000);
}
