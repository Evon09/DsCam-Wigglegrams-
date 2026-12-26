// Teste 3: o leitor de cartão que vem na tela.
// Ligue os 4 furos do lado do cartão: SD_SCK no 12, SD_MOSI no 11, SD_MISO no 13, SD_CS no 9.
// Cartão de até 32 GB, em FAT32.
// Certo: grava um arquivo, lê de volta e os dois são iguais.
#include <dsiCam.h>

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 3: cartao ==");
  telaLiga(mcpLiga());  // com o MCP23017 já montado, o RESET da tela é com ele
  titulo("TESTE 3: CARTAO");

  if (!cartaoLiga()) parou(2, "Cartao nao responde");
  linha(2, "Cartao: " + String((uint32_t)(SD.cardSize() / 1048576)) + " MB", VERDE);

  // 100 kB com um padrão conhecido
  static uint8_t a[1024], b[1024];
  for (int i = 0; i < 1024; i++) a[i] = i * 7 + 3;
  File f = SD.open("/TESTE.BIN", FILE_WRITE);
  if (!f) parou(3, "Nao abre arquivo");
  uint32_t t = millis();
  bool ok = true;
  for (int i = 0; i < 100; i++) ok &= f.write(a, 1024) == 1024;
  f.close();
  t = millis() - t;
  if (!ok) parou(3, "Falhou ao gravar");
  linha(3, "Gravou 100 kB: " + String(t) + " ms", VERDE);

  f = SD.open("/TESTE.BIN");
  if (!f) parou(4, "Nao abre para ler");
  for (int i = 0; i < 100; i++) ok &= f.read(b, 1024) == 1024 && !memcmp(a, b, 1024);
  f.close();
  SD.remove("/TESTE.BIN");
  if (!ok) parou(4, "Leu diferente");
  linha(4, "Leu igual", VERDE);
  linha(6, "TUDO CERTO", VERDE);
  linha(7, "Pode ir para o teste 4");
}

void loop() { delay(1000); }
