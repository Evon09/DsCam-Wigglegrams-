# Câmera estilo DSi com wigglegram

Um ESP32-S3, cinco câmeras VGA (640×480, como o DSi), tela, encoder, botão de foto e conectores para impressora térmica. As câmeras tiram a foto uma depois da outra.

Ainda não foi montado nem testado.

**Página interativa:** abra [camera.html](camera.html) no navegador. Tem as placas em escala, cada fio clicável, a lista de peças e a montagem passo a passo.

## Peças

| Peça | Qtd | € aprox. |
|---|---|---|
| OV7670 **sem FIFO**, 18 pinos (5 e uma de reserva) | 6 | 12 |
| ESP32-S3 **N16R8**, placa de 44 pinos | 1 | 12 |
| MCP23017, DIP-28 | 1 | 2 |
| Encoder KY-040 | 1 | 2 |
| Botão, resistores, diodo 1N5817, capacitores de 1000 µF e 100 nF, conectores, placa perfurada | | 6 |
| Tela TFT com encaixe de cartão | já tenho | 0 |
| **Total** | | **34** |

À parte: impressora térmica 58 mm TTL de **5–9 V** e power bank de 5 V / 3 A. Só o preço da câmera (2 €) é real, os outros são estimativa.

## Caixa em 3D

Os arquivos para a Ender 3 estão em [../3d](../3d), uma mesa por cor. O modelo 3D desta versão está guardado em [../modelo-3d](../modelo-3d). Meça as suas peças antes de imprimir.

## Ligações

![Ligações](ligacoes.svg)

| Câmeras (fios comuns) | GPIO | Tela e cartão | GPIO | Outros | GPIO |
|---|---|---|---|---|---|
| D0, D1, D2, D3 | 4, 5, 6, 7 | SCK | 12 | Encoder CLK | 47 |
| D4, D5, D6, D7 | 15, 16, 17, 18 | MOSI | 11 | Encoder DT | 21 |
| XCLK | 1 | MISO (cartão) | 13 | Impressora RXD | 8 |
| PCLK | 2 | CS da tela | 10 | Impressora TXD | 3 |
| VSYNC, HREF | 42, 41 | DC | 14 | | |
| SDA, SCL | 40, 39 | CS do cartão | 9 | | |

O MCP23017 cuida do que é lento: liga e desliga cada câmera (pinos 21 a 25, da CAM1 à CAM5), lê o botão de foto e o apertar do encoder, e reinicia a tela. Usa os mesmos fios SDA e SCL das câmeras.

## Conectores da impressora

| J1, dados (4 vias) | J2, força (2 vias) |
|---|---|
| 1: não ligar | 1: VH, 5 V |
| 2: TXD da impressora | 2: GND |
| 3: RXD da impressora | |
| 4: GND | |

É a mesma ordem dos conectores da CSN-A2. Em outro modelo, confira antes de ligar.

- A força da impressora sai direto da entrada USB, com fio grosso. **Nunca pelo pino 5V do ESP.**
- Meça o TXD da impressora parada: deve dar 3,3 V. Se der 5 V, não ligue direto no ESP.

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
- [Manual da CSN-A2](https://cdn-shop.adafruit.com/datasheets/CSN-A2%20User%20Manual.pdf)
- A primeira versão, maior e mais cara, está em [antigo/hardware.md](../../../docs/antigo/hardware.md)
