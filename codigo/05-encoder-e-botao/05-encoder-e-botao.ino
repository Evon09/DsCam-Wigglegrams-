// Teste 5: o encoder e o botão de foto.
// Ligue: CLK no 47, DT no 21, SW no pino 3 do MCP23017, + em 3V3 (nunca 5 V), GND.
// Botão: uma perna no pino 2 do MCP23017, a outra no GND.
// Certo: o número muda 1 a cada clique, e cada aperto conta 1.
#include <dsiCam.h>

int total = 0, fotos = 0, apertos = 0;
bool foiDireita = false, foiEsquerda = false, avisou = false;

void mostraTudo() {
  linha(2, "Giro:    " + String(total));
  linha(3, "Encoder: " + String(apertos) + " apertos");
  linha(4, "Botao:   " + String(fotos) + " apertos");
  if (!avisou && foiDireita && foiEsquerda && fotos && apertos) {
    avisou = true;
    linha(6, "TUDO CERTO", VERDE);
    linha(7, "Pode ir para o teste 6");
  }
}

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 5: encoder e botao ==");
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 5: CONTROLES");
  if (!ok) parou(2, "MCP23017 nao responde");
  encoderLiga();
  mostraTudo();
  Serial.println("Gire para os dois lados, aperte o encoder e o botao.");
}

void loop() {
  const int g = girou();
  const bool e = encoderApertado(), f = fotoApertada();
  if (g > 0) foiDireita = true;
  if (g < 0) foiEsquerda = true;
  total += g; apertos += e; fotos += f;
  if (g || e || f) mostraTudo();
  delay(5);
}
