# Câmera estilo DSi com wigglegram

Um ESP32-S3, cinco câmeras VGA (640×480, como o DSi), tela, encoder, botão de foto e conectores para impressora térmica. As câmeras tiram a foto uma depois da outra.

Ainda não foi montado nem testado.

**Página interativa:** abra [camera.html](camera.html) no navegador. Tem as placas em escala, cada fio clicável, a lista de peças e a montagem passo a passo.

**Tela da câmera:** abra [interface.html](interface.html) para testar o menu, a câmera, o álbum e a impressão. O desenho está em [tela.js](tela.js), em 160 × 128 pontos, só com formas simples. O programa do ESP32 ainda não foi escrito.

## Peças

| Peça | Qtd | € aprox. |
|---|---|---|
| OV7670 **sem FIFO**, 18 pinos (5 e uma de reserva) | 6 | 12 |
| ESP32-S3 **N16R8**, placa de 44 pinos | 1 | 12 |
| MCP23017, DIP-28 | 1 | 2 |
| Encoder KY-040 | 1 | 2 |
| Botão, resistores, diodo 1N5817, capacitores de 1000 µF e 100 nF, conectores, cabos jumper, placa perfurada | | 7 |
| Tela TFT 1,8" ST7735 (128 × 160) com leitor de cartão SD | já tenho | 0 |
| **Total** | | **35** |

À parte: impressora térmica QR701 TTL de 58 mm (cerca de 24 €), papel térmico de 57 × 30 mm e power bank de 5 V / 3 A. Só o preço da câmera (2 €) é real, os outros são estimativa.

## Caixa em 3D

Estilo technozen, com cara de portátil dos anos 2000: a câmera tem silhueta de nuvem, o módulo tem forma de tigela, a frente é branca e as costas são de plástico azul transparente, que deixa ver a placa.

Cada peça usa uma cor só, para impressora sem multicor. As linhas de areia rastelada são só relevo.

| Mesa | Filamento | Peças |
|---|---|---|
| 1 | branco brilhante | frente da câmera e módulo da impressora |
| 2 | branco brilhante | dial, roda e presilhas |
| 3 | azul-água transparente | traseira da câmera e tampa do módulo |
| 4 | azul-água transparente | visor e moldura |
| 5 | verde-lima | botão de foto |

- Peças transparentes: 100% de preenchimento, camada de 0,28 mm, devagar e uns 10 °C mais quente. Ficam translúcidas, não como vidro. Teste antes com um quadradinho de 2,4 mm.
- Se entrar luz de lado nas fotos, imprima o visor em branco.
- Imprimir a frente sobre vidro limpo deixa o branco mais brilhante.

Os arquivos para a Ender 3 estão em [../3d](../3d). O modelo 3D desta versão está guardado em [../modelo-3d](../modelo-3d). Meça as suas peças antes de imprimir.

## Ligações

![Ligações](ligacoes.svg)

| Câmeras (fios comuns) | GPIO | Tela e cartão | GPIO | Outros | GPIO |
|---|---|---|---|---|---|
| D0, D1, D2, D3 | 4, 5, 6, 7 | SCK e SD_SCK | 12 | Encoder CLK | 47 |
| D4, D5, D6, D7 | 15, 16, 17, 18 | SDA e SD_MOSI | 11 | Encoder DT | 21 |
| XCLK | 1 | SD_MISO | 13 | Impressora RXD | 8 |
| PCLK | 2 | CS | 10 | Impressora TXD | 3 |
| VSYNC, HREF | 42, 41 | A0 (é o DC) | 14 | | |
| SDA, SCL | 40, 39 | SD_CS | 9 | | |

Na tela, VCC e LED vão em 3V3, e RESET vai no pino 1 do MCP23017. **O pino SDA da tela é dado do SPI (GPIO11), não o SDA das câmeras (GPIO40).**

O MCP23017 cuida do que é lento: liga e desliga cada câmera (pinos 21 a 25, da CAM1 à CAM5), lê o botão de foto e o apertar do encoder, e reinicia a tela. Usa os mesmos fios SDA e SCL das câmeras.

## Conectores da impressora

| J1, dados (3 pinos, cabo jumper) | J2, força (JST-XH de 2 vias) |
|---|---|
| 1: TXD da impressora | 1: VH, 5 V |
| 2: RXD da impressora | 2: GND |
| 3: GND | |

**Impressora: QR701 na versão TTL** (GOOJPRT QR701 TTL ou JP-QR701-TTL), de 5 a 9 V. O painel tem 111 × 65 mm, que é a medida usada na caixa.

- **Não compre a versão RS232.** O sinal dela pode chegar a uns 12 V e queima o ESP. As duas são iguais por fora.
- **Meça antes de ligar no ESP:** com a impressora sozinha nos 5 V, o TXD parado tem de dar perto de 3,3 V contra o GND. Se der 5 V ou negativo, não ligue.
- **O cabo dela tem 5 fios**, que costumam ser GND, RX, TX, DTR e VH. Confira na etiqueta. TX, RX e GND vão em 3 jumpers até o J1. VH e GND vão no cabo do J2. O DTR fica solto e isolado.
- **J1 usa 3 cabos jumper macho-fêmea.** A fêmea entra nos pinos da câmera e a macho é emendada no cabo da impressora. O jumper não tem lado certo: a seta na caixa mostra o pino 1.
- **J2 usa conector JST e fio AWG 22**, porque o jumper é fino demais para a corrente da impressora.
- **Papel:** rolo térmico de 57 × 30 mm. O 57 × 35 também serve pela ficha. O 57 × 40 não, porque o limite é 39 mm.
- A força da impressora sai direto da entrada USB, com fio grosso. **Nunca pelo pino 5V do ESP.**

## Cuidados

- Ponha o ESP no meio, atrás da CAM3. Assim nenhum fio de câmera passa muito de 10 cm, mesmo com as cinco lado a lado. Comece com o XCLK em 10 MHz.
- O encoder vai em 3,3 V, não em 5 V.
- O resistor de 4,7 kΩ em cada PWDN faz as câmeras começarem desligadas. Sem ele, as cinco ligam juntas e brigam pelos fios.
- Compre as câmeras todas do mesmo vendedor, para a cor sair parecida.

## Ordem de montagem

1. **Uma câmera, tela, encoder e botão.** Já tira foto, salva no cartão e faz sobreposição.
2. **Segunda câmera.** Testa a troca. O datasheet garante que dados e clock se soltam com a câmera desligada, mas não é claro sobre VSYNC e HREF. Aqui se mede também o tempo entre fotos (espero de 0,7 a 1,5 s com as cinco).
3. **As outras três câmeras e o GIF.**
4. **Impressora.**
5. **Caixa impressa em 3D.** Cada módulo tem cerca de 35 × 34 mm, então as cinco ocupam uns 18 cm, com 14 cm entre as lentes das pontas.

## Fontes

- [Datasheet da OV7670](https://www.fdi.ucm.es/profesor/mendias/das/docs/OV7670_2006.pdf)
- [Medidas do módulo](https://botland.com.pl/en/camera-to-arduino-and-raspberry-pi/4935-camera-module-ov7670-b-03mpx-640x480px-30fps-waveshare-9828.html)
- [Ficha da JP-QR701-TTL](https://rdiot.tistory.com/147)
- [Manual da CSN-A2](https://cdn-shop.adafruit.com/datasheets/CSN-A2%20User%20Manual.pdf)
- A primeira versão, maior e mais cara, está em [antigo/hardware.md](../../../docs/antigo/hardware.md)
