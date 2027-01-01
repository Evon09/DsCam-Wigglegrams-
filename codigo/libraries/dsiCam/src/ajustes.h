// Ajustes da dsiCam. Mude aqui e todos os testes passam a usar.
#pragma once

// ---- Tela ----
#define TELA_GRANDE 0             // 0: tela de 1,8" ST7735. 1: tela de 2,8" ILI9341, a da versão 13 e das skins
#define TELA_TIPO INITR_BLACKTAB  // só na de 1,8". Cores trocadas ou faixa na borda: INITR_GREENTAB ou INITR_REDTAB
#define TELA_ROTACAO 1            // 1 ou 3. Se a imagem sair de cabeça para baixo, troque
#define TELA_MHZ 20               // chuvisco na tela: baixe para 10

// ---- Tema ----
#define TEMA 0                    // 0: Jardim. 1 a 26: o número da sua skin. Por enquanto só o teste 12 usa

// ---- Cartão ----
#define CARTAO_MHZ 10             // cartão falhando: baixe para 4

// ---- Câmeras ----
#define CAM_XCLK_MHZ 10           // comece em 10
#define CAM_RAPIDA 0              // 0: até 6 quadros por segundo, bom para começar. 1: até 25, depois que o teste 7 passar
#define CAM_ESPELHA 0             // 1 espelha a imagem
#define CAM_VIRA 0                // 1 vira de cabeça para baixo
#define CAM_TROCA_BYTES 0         // 1 se as cores saírem muito erradas, tipo negativo
#define CAM_DESCARTA 2            // quadros jogados fora depois de trocar de câmera
#define CAM_QUADROS 2             // se o monitor serial encher de FB-OVF, ponha 1: fica mais lento, mas folgado
#define CAM_FORCA 1               // chuvisco no teste 7: ponha 3, o sinal da câmera sai mais forte

// ---- Wigglegram ----
#define ALINHA 1                  // 1: desliza as fotos até o assunto do meio ficar parado. 0: deixa como saíram
#define ALINHA_ORIGINAIS 1        // 1: guarda também as fotos sem alinhar. 0: grava mais rápido

// ---- Encoder ----
#define ENC_PASSOS 4              // se cada clique contar 2, use 8. Se precisar de dois cliques para contar 1, use 2
#define ENC_INVERTE 0             // 1 se girar para o lado contrário

// ---- Impressora ----
#define IMP_BAUD 9600             // segure o botão dela ao ligar: a folha de teste mostra o número
#define IMP_CALOR 80              // 60 a 140. Mais alto sai mais escuro e puxa mais corrente

// ---- Flash ----
#define FLASH_MAX_MS 4500         // desliga sozinho. Nunca passe de 5000: o LED esquenta e o plástico amolece
