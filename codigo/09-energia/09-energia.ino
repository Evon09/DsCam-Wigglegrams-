// Teste 9: a câmera no power bank.
// Ligue a entrada USB-C, o capacitor de 1000 µF (faixa clara no GND) e o diodo 1N5817 (faixa no ESP).
// Grave este programa com o power bank DESLIGADO. Depois tire o cabo do computador e ligue o power bank.
// Certo: 10 minutos sem reiniciar. Se o tempo na tela voltar ao zero, faltou força.
// Antes, com o multímetro: 5 V e GND não podem apitar. O pino 5V do ESP dá perto de 4,7 V.
#include <dsiCam.h>
#include <Preferences.h>

Preferences memoria;
uint32_t quadros = 0, falhas = 0;
bool temCam[5];

const char *motivo() {
  switch (esp_reset_reason()) {
    case ESP_RST_POWERON: return "ligou";
    case ESP_RST_BROWNOUT: return "FALTOU FORCA";
    case ESP_RST_PANIC: return "programa caiu";
    case ESP_RST_INT_WDT: case ESP_RST_TASK_WDT: case ESP_RST_WDT: return "programa travou";
    default: return "reiniciou";
  }
}

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 9: energia ==");
  memoria.begin("energia");
  const bool quedaAgora = esp_reset_reason() == ESP_RST_BROWNOUT;
  const int quedas = quedaAgora ? memoria.getInt("quedas", 0) + 1 : 0;  // zera quando você liga de novo
  memoria.putInt("quedas", quedas);
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 9: ENERGIA");
  linha(1, String("Partida: ") + motivo(), quedaAgora ? VERMELHO : BRANCO);
  linha(2, "Quedas de forca: " + String(quedas), quedas ? VERMELHO : VERDE);
  if (!ok) parou(3, "MCP23017 nao responde");
  int n = 0;
  if (psramFound()) for (int i = 0; i < 5; i++) n += temCam[i] = camAcorda(i);
  linha(3, "Cameras: " + String(n));
}

void loop() {
  static int c = 0;
  static uint32_t mostrou = 0;
  c = (c + 1) % 5;
  if (temCam[c]) {  // trabalho de verdade: troca de câmera e lê um quadro
    camera_fb_t *q = camAcorda(c) ? camFoto(1) : nullptr;
    if (q) quadros++; else falhas++;
    camSolta(q);
  } else delay(10);
  if (millis() - mostrou < 1000) return;
  mostrou = millis();
  const uint32_t s = millis() / 1000;
  char b[32]; snprintf(b, sizeof b, "Sem cair: %lu:%02lu", (unsigned long)(s / 60), (unsigned long)(s % 60));
  linha(5, b, AMARELO);
  linha(6, "Fotos: " + String(quadros) + "  falhas: " + String(falhas), falhas ? VERMELHO : BRANCO);
  if (s >= 600) linha(8, falhas ? "Nao caiu, mas falhou" : "TUDO CERTO", falhas ? VERMELHO : VERDE);
}
