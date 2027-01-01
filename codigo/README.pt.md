[English](README.md) · **Português**

# Códigos de teste

Um código para cada etapa da montagem, do ESP32 sozinho até a câmera completa. Ligue uma coisa, grave o teste dela, e só siga quando der certo. O resultado aparece na tela da câmera e no monitor serial.

> [!WARNING]
> Todos compilam, mas ninguém rodou ainda numa placa de verdade. Se algo não bater com a tabela, abra uma [issue](https://github.com/Evon09/DsCam-Wigglegrams-/issues).

## Preparar o Arduino IDE

1. Baixe este repositório em **Code > Download ZIP** e descompacte.
2. Em **File > Preferences > Sketchbook location**, escolha a pasta `codigo`. Anote o caminho antigo para voltar depois. Assim ele acha os testes e a biblioteca `dsiCam`.
3. Em **Tools > Board > Boards Manager**, procure `esp32` e instale o da **Espressif Systems**, versão 4.0.0. É grande e demora.
4. Em **Tools > Manage Libraries**, instale **Adafruit ST7735 and ST7789 Library** e aceite as dependências. Se a sua tela for a de 2,8" (versão 13 ou qualquer [skin](../skins/README.pt.md)), instale também **Adafruit ILI9341** e mude `TELA_GRANDE` para `1` em [ajustes.h](libraries/dsiCam/src/ajustes.h).
5. Ligue o ESP32 pela porta **UART** e escolha em **Tools**:

| Opção | Valor |
|---|---|
| Board | ESP32S3 Dev Module |
| USB CDC On Boot | Disabled |
| Flash Size | 16MB (128Mb) |
| Partition Scheme | 16M Flash (3MB APP/9.9MB FATFS) |
| PSRAM | OPI PSRAM |

Abra o teste em **File > Sketchbook**, clique em **Upload** e abra o **Serial Monitor** em **115200**. Se não gravar, segure BOOT, aperte RST e solte os dois.

> [!IMPORTANT]
> Deixe o power bank desligado enquanto o cabo do computador estiver no ESP.

## Os testes

| Teste | O que ligar | Tem de acontecer | Se der errado |
|---|---|---|---|
| [01-esp](01-esp/01-esp.ino) | Só o ESP32 | O LED troca de cor, e o monitor mostra 8 MB de PSRAM | PSRAM em "OPI PSRAM". LED apagado com o texto certo: siga, em algumas placas falta uma ponte de solda |
| [02-tela](02-tela/02-tela.ino) | A tela, com RESET em 3V3 | Vermelho, verde, azul, branco e uma moldura amarela inteira | Tela branca: A0, CS e RESET. Cores trocadas: `TELA_TIPO` |
| [03-cartao](03-cartao/03-cartao.ino) | O lado do cartão | "Leu igual" | Cartão em FAT32, até 32 GB. Fios curtos, ou baixe `CARTAO_MHZ` |
| [04-expansor](04-expansor/04-expansor.ino) | O MCP23017. O RESET da tela passa para o pino 1 dele | "Respondeu no 0x20" | SDA e SCL trocados, resistores de 4,7 kΩ, A0 A1 A2 no GND |
| [05-encoder-e-botao](05-encoder-e-botao/05-encoder-e-botao.ino) | Encoder e botão | Cada clique muda 1, cada aperto conta 1 | `ENC_PASSOS` e `ENC_INVERTE` |
| [06-uma-camera](06-uma-camera/06-uma-camera.ino) | CAM 3 | Imagem ao vivo. O botão salva, e o encoder mostra barras coloridas | A tela diz qual fio está parado. Desfocada: gire a lente |
| [07-duas-cameras](07-duas-cameras/07-duas-cameras.ino) | CAM 2 | 100 trocas sem falha, as duas imagens limpas e as barras coloridas sem sujeira | Pare aqui: uma câmera dormindo está atrapalhando a outra, ou o sinal está fraco. Tente `CAM_FORCA` em 3 |
| [08-cinco-cameras](08-cinco-cameras/08-cinco-cameras.ino) | CAM 1, 4 e 5 | O botão tira cinco fotos, e elas balançam na tela. Apertar o encoder amplia o meio: **acerte o foco aqui**, a uns 2 metros | O PWDN da câmera que ficou vermelha |
| [09-energia](09-energia/09-energia.ino) | Entrada USB-C, capacitor e diodo, no power bank | 10 minutos sem reiniciar | Cabo ou power bank fraco, fio fino, capacitor |
| [10-impressora](10-impressora/10-impressora.ino) | Impressora, no power bank | O encoder imprime texto, o botão imprime a foto | Lixo no papel: `IMP_BAUD`. Reinicia: power bank fraco |
| [11-flash](11-flash/11-flash.ino) | Flash, no power bank. O sinal vai no GPIO 38 | Meio segundo de luz a cada aperto | Fraco: o módulo quer 5 V no S, use um transistor |
| [12-camera-completa](12-camera-completa/12-camera-completa.ino) | Tudo | Já dá para fotografar, salvar e imprimir | Volte ao teste da parte que falhou |

Antes de encaixar a impressora e o flash, faça as medidas com o multímetro que estão no começo do código. Impressora com sinal de 5 V ou negativo queima o ESP32.

O teste 7 responde à maior dúvida do projeto: se a OV7670 solta os fios de imagem quando dorme. O guia do fabricante diz que sim, falta ver nas suas. Faça antes de ligar as outras três.

## Ajustes

Tudo que pode mudar de uma peça para outra está em [ajustes.h](libraries/dsiCam/src/ajustes.h): cores da tela, tema, passo do encoder, velocidade da câmera e da impressora. Mude uma vez e vale para todos os testes.

As câmeras começam devagar, até 6 quadros por segundo, e as cinco fotos levam alguns segundos. Quando o teste 7 passar, ponha `CAM_RAPIDA` em 1 e repita. Se continuar limpo, fique assim.

## Alinhamento e 3 lentes

As câmeras nunca ficam perfeitamente paralelas. Por isso os testes 8 e 12 deslizam cada foto até o meio dela bater com o da câmera do meio: **deixe o assunto no centro da imagem**. As bordas que sobram são cortadas. As fotos alinhadas ficam em `W0001-1.BMP` e seguintes, e as originais em `O0001-1.BMP`. Parede lisa ou foto escura não dá para alinhar.

No teste 12, girar o encoder escolhe 5 lentes (assunto a 2 metros ou mais), 3 lentes (mais perto, e mais rápido) ou foto. Para desligar o alinhamento, ponha `ALINHA` em 0.

O alinhamento foi testado só no computador, com imagens simuladas e um wigglegram real. Falta testar na placa.

## O que falta

O teste 12 é simples de propósito. O GIF, o álbum e os menus da [tela interativa](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html) ficam para o programa final.
