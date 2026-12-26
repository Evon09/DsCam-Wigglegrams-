// Teste 4: o MCP23017, o chip que liga as câmeras e lê os botões.
// Ligue: SDA no 40, SCL no 39, 3V3, GND, RESET em 3V3, A0 A1 A2 em GND,
// e um resistor de 4,7 kΩ de SDA para 3V3 e outro de SCL para 3V3.
// Passe o RESET da tela para o pino 1 dele.
// Certo: acha o endereço 0x20 e a tela pisca, porque agora é ele que a reinicia.
#include <dsiCam.h>

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 4: MCP23017 ==");
  const bool ok = mcpLiga();
  int achou = 0;
  for (int e = 8; e < 0x78; e++) {
    Wire.beginTransmission(e);
    if (Wire.endTransmission() == 0) { Serial.printf("Respondeu: 0x%02X\n", e); achou++; }
  }
  if (!achou) Serial.println("ERRO: ninguem respondeu. Confira SDA, SCL e os resistores de 4,7 k para 3V3.");
  if (achou && !ok) Serial.println("ERRO: respondeu, mas nao no 0x20. A0, A1 e A2 (15, 16 e 17) vao no GND.");
  if (!ok) { for (;;) delay(1000); }

  telaLiga();
  titulo("TESTE 4: MCP23017");
  linha(2, "Respondeu no 0x20", VERDE);

  // grava e lê de volta um registro sem efeito nas saídas
  bool igual = true;
  for (int v = 0; v < 256; v++) { igual &= i2cEscreve(MCP, 0x06, v) && i2cLe(MCP, 0x06) == v; }
  i2cEscreve(MCP, 0x06, 0);
  if (!igual) parou(3, "Erros na conversa");
  linha(3, "256 leituras certas", VERDE);
  linha(5, "TUDO CERTO", VERDE);
  linha(6, "Pode ir para o teste 5");
}

void loop() { delay(1000); }
