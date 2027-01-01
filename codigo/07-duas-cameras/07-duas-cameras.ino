// Teste 7: duas câmeras nos mesmos fios. É o teste mais importante do projeto.
// Ligue a CAM 2 nos mesmos fios da CAM 3, com o PWDN dela no pino 22 do MCP23017
// e 4,7 kΩ para 3V3.
// Certo: 100 trocas sem nenhuma falha, as barras limpas e as duas imagens limpas.
// Com falhas, pare aqui: uma câmera desligada está atrapalhando a outra.
#include <dsiCam.h>

const int A = 1, B = 2;  // CAM 2 e CAM 3

void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n== Teste 7: duas cameras ==");
  const bool ok = mcpLiga();
  telaLiga();
  titulo("TESTE 7: DUAS CAMERAS");
  if (!ok) parou(2, "MCP23017 nao responde");
  if (!psramFound()) parou(2, "Sem PSRAM (teste 1)");
  encoderLiga();
  if (!camAcorda(B)) parou(2, "CAM 3 nao responde");
  linha(2, "CAM 3 respondeu", VERDE);
  if (!camAcorda(A)) parou(3, "CAM 2 nao responde");
  linha(3, "CAM 2 respondeu", VERDE);

  int muda = 0, semQuadro = 0, fios = 0;
  uint32_t total = 0, pior = 0;
  for (int i = 0; i < 100; i++) {
    const uint32_t t = millis();
    if (!camAcorda(i & 1 ? A : B)) { muda++; continue; }
    camera_fb_t *q = camFoto(CAM_DESCARTA);
    if (!q) { semQuadro++; continue; }
    const uint32_t d = millis() - t;
    total += d; pior = max(pior, d);
    if (fiosParados(q->buf)) fios++;
    if (i % 10 < 2) mostra(q->buf);
    camSolta(q);
    if (i % 10 == 9) Serial.printf("%d trocas\n", i + 1);
  }
  // Mais 40 trocas com as barras coloridas que a própria câmera desenha: se uma atrapalhar a outra, as barras saem riscadas.
  int base[2] = {0, 0}, pioresBarras = 0;
  for (int i = -2; i < 40; i++) {
    const int k = i & 1;
    if (!camAcorda(k ? A : B)) { muda++; continue; }
    if (i < 0) { sensor_t *s = esp_camera_sensor_get(); s->set_colorbar(s, 1); }
    camera_fb_t *q = camFoto(i < 0 ? CAM_DESCARTA + 2 : CAM_DESCARTA);
    if (!q) { semQuadro++; continue; }
    const int suja = barrasSujas(q->buf);
    if (i < 0) base[k] = suja; else pioresBarras = max(pioresBarras, suja);
    if (i < 0 || i % 10 < 2) mostra(q->buf);
    camSolta(q);
  }
  for (int c : {A, B}) if (camAcorda(c)) { sensor_t *s = esp_camera_sensor_get(); s->set_colorbar(s, 0); }
  Serial.printf("Barras, pontos errados em mil: CAM 3 %d, CAM 2 %d, pior nas trocas %d\n", base[0], base[1], pioresBarras);
  const bool semBarras = max(base[0], base[1]) > 50;  // já saíram ruins sem trocar: o número não serve, decida no olho
  const bool sujas = !semBarras && pioresBarras > 50;
  const int falhas = muda + semQuadro + fios + sujas, boas = 100 - min(100, muda + semQuadro);
  titulo("TESTE 7: RESULTADO");
  linha(2, "Nao respondeu: " + String(muda), muda ? VERMELHO : VERDE);
  linha(3, "Sem quadro:    " + String(semQuadro), semQuadro ? VERMELHO : VERDE);
  linha(4, "Fio parado:    " + String(fios), fios ? VERMELHO : VERDE);
  linha(6, semBarras ? String("Barras: veja no olho") : "Barras: " + String(sujas ? "riscadas" : "limpas"), semBarras ? AMARELO : sujas ? VERMELHO : VERDE);
  if (boas) linha(5, "Troca: " + String(total / boas) + " ms, pior " + String(pior));
  linha(7, falhas ? "TEM FALHA: pare aqui" : semBarras ? "Falta voce olhar" : "TUDO CERTO", falhas ? VERMELHO : semBarras ? AMARELO : VERDE);
  linha(8, "Botao: ver as duas");
  esqueceBotoes();
  while (!fotoApertada()) delay(10);
  tela.fillScreen(PRETO);
}

// Alterna as duas ao vivo. Olhe se aparece risco, chuvisco ou uma imagem dentro da outra.
void loop() {
  static int n = 0;
  const int c = n++ & 1 ? A : B;
  if (!camAcorda(c)) { linha(9, "Falhou a CAM " + String(c + 1), VERMELHO); delay(500); return; }
  camera_fb_t *q = camFoto(CAM_DESCARTA);
  if (!q) { linha(9, "Sem quadro da CAM " + String(c + 1), VERMELHO); return; }
  mostra(q->buf);
  camSolta(q);
  tela.setTextSize(1); tela.setTextColor(AMARELO, PRETO); tela.setCursor(4, 120); tela.printf("CAM %d", c + 1);
}
