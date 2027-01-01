[English](parts-and-wiring.md) · **Português**

# Câmera estilo DSi com wigglegram

Um ESP32-S3, cinco câmeras VGA (640×480, como o DSi), tela, encoder, botão de foto e dois módulos opcionais: flash em cima e impressora térmica embaixo. As câmeras tiram a foto uma depois da outra.

Ainda não foi montado nem testado.

**Página interativa:** abra o [circuito](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=pt). Mostra a placa compacta e a câmera sendo montadas em 3D, passo a passo, com cada fio e furo e a lista de peças.

**Tela da câmera:** [experimente aqui](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=pt). Dá para testar o menu, a câmera, o álbum e a impressão. O desenho está em [tela.js](tela.js), em 160 × 128 pontos, só com formas simples. Os [códigos de teste](../codigo/README.pt.md) de cada etapa já existem. O programa final, com esses menus, ainda não.

## Peças

**Conte com uns 110 € para a câmera atual**, com envio e taxas, sem impressora, flash, cartão, power bank e filamento. A tabela abaixo é só uma estimativa do começo, peça por peça e sem envio. Os preços mais novos (os da TME ainda por confirmar), os pacotes mínimos e os links estão na [lista de compras](compras-dsicam.xlsx).

| Peça | Qtd | € aprox. |
|---|---|---|
| OV7670 **sem FIFO**, 18 pinos (5 e uma de reserva) | 6 | 12 |
| ESP32-S3 **N16R8**, placa de 44 pinos | 1 | 12 |
| MCP23017, DIP-28 | 1 | 2 |
| Encoder KY-040 | 1 | 2 |
| Botão, resistores, diodo 1N5817, capacitores de 1000 µF e 100 nF, conectores, cabos jumper, placa perfurada | | 7 |
| Encaixe da impressora: barras de 6 pinos, macho e fêmea, e 4 ímãs de 10 × 3 mm | | 2 |
| Flash, opcional: módulo LED branco 3 W de 5 V com 3 pinos, 4 ímãs de 10 × 3 mm | | 3 |
| Tela TFT 2,8" ILI9341 (240 × 320), módulo MSP2807 de 86 × 50 mm com leitor de cartão SD: [Eckstein](https://eckstein-shop.de/28inch-TFT-Touchscreen-Display-Modul-ILI9341-240x320-mit-SPI-Schnittstelle-EN) | 1 | 10 |
| **Total** | | **50** |

À parte: impressora térmica QR701 TTL de 58 mm (cerca de 24 €), papel térmico de 57 × 30 mm e power bank de 5 V / 3 A. Nesta tabela, só os preços da câmera (2 €) e da tela são reais, os outros são estimativa. O envio da tela para Portugal começa em uns 8 €. Confira a medida antes de comprar outra: algumas de 2,8" têm 81 × 51 mm e não cabem.

## Caixa em 3D

Estilo technozen, com cara de portátil dos anos 2000. O corpo é um seixo liso, feito de poucas curvas grandes, sem gomos nem círculos. A frente é branca e as costas são de plástico azul transparente, que deixa ver a placa.

Os módulos continuam essas curvas:

- **Flash:** duas abas se deitam na curva do teto. Quatro ímãs seguram, e uma chave oval alinha. A luz atravessa uma janela fina na própria parede branca.
- **Impressora:** o topo repete a curva de baixo da câmera e as pontas sobem até abraçar os cantos. Encosta por baixo e prende com um clique.

As entradas têm acabamento próprio:

- **Cartão, USB-C e flash:** cada um tem uma moldura oval branca, impressa à parte e colada por fora. A do cartão é um poço fechado com a fenda no fundo, então não se vê o miolo da câmera.
- **Botão de foto:** um anel branco inclinado, que acompanha a curva do teto. Cole o anel antes de pôr o botão.
- **Lente do meio:** um anel verde-lima colado no painel, como na abertura da tela. Cole antes de montar as câmeras, porque o vapor da cola embaça as lentes.
- **Poucos parafusos:** 15 no total. As tampas têm ganchos de um lado e parafusos do outro, e as peças de dentro usam pinos.
- **Encaixe da impressora:** uma moldura oval igual às outras, com um conector de 6 furos dentro, embaixo da lente do meio.
- Prove as molduras com as peças de verdade antes de colar: o lugar do leitor de cartão e o tamanho da plaquinha USB-C são estimados.

Cada peça usa uma cor só, para impressora sem multicor. Nenhuma precisa de suporte.

Antes da caixa inteira, imprima o [teste de encaixe](../3d/teste-de-encaixe/README.pt.md): uma mesa só, uns 70 g.

| Mesa | Filamento | Peças |
|---|---|---|
| 1 | branco brilhante | frente da câmera, módulo da impressora, moldura do USB-C, pé do conector e presilhas |
| 2 | branco brilhante | flash, dial, painel das lentes e molduras do cartão, do botão, do flash e do encaixe |
| 3 | azul-água transparente | traseira da câmera e tampa do módulo |
| 4 | azul-água transparente | aro das lentes, moldura e tampa do flash |
| 5 | verde-lima | botão de foto, trava da impressora e anel da lente do meio |

Sem a impressora, apague as peças do módulo na mesa antes de imprimir. Ou imprima só as peças que quiser, uma a uma, em `3d/stl`.

- Peças transparentes: 100% de preenchimento (obrigatório nas duas tampas, por causa dos ganchos), camada de 0,2 mm, devagar e uns 10 °C mais quente. Ficam translúcidas, não como vidro. Teste antes com um quadradinho de 2,4 mm.
- Se entrar luz de lado nas fotos, imprima o aro das lentes em branco.
- Imprimir a frente sobre vidro limpo deixa o branco mais brilhante.

Os arquivos para a Ender 3 estão em [../3d](../3d). Para girar a câmera e ver por dentro, abra o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html). A montagem passo a passo, em 3D, está em [Circuito e montagem](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html), e os arquivos do modelo em [versoes/13-tela-maior/modelo-3d](../versoes/13-tela-maior/modelo-3d). Meça as suas peças antes de imprimir.

## Ligações

![Ligações](ligacoes.svg)

| Câmeras (fios comuns) | GPIO | Tela e cartão | GPIO | Outros | GPIO |
|---|---|---|---|---|---|
| D0, D1, D2, D3 | 4, 5, 6, 7 | SCK e SD_SCK | 12 | Encoder CLK | 47 |
| D4, D5, D6, D7 | 15, 16, 17, 18 | SDA e SD_MOSI | 11 | Encoder DT | 21 |
| XCLK | 1 | SD_MISO | 13 | Impressora RXD | 8 |
| PCLK | 2 | CS | 10 | Impressora TXD | 3 |
| VSYNC, HREF | 42, 41 | A0 (é o DC) | 14 | Flash, sinal | 38 |
| SDA, SCL | 40, 39 | SD_CS | 9 | | |

Na tela, VCC e LED vão em 3V3, e RESET vai no pino 1 do MCP23017. **O pino SDA da tela é dado do SPI (GPIO11), não o SDA das câmeras (GPIO40).**

O MCP23017 cuida do que é lento: liga e desliga cada câmera (pinos 21 a 25, da CAM1 à CAM5), lê o botão de foto e o apertar do encoder, e reinicia a tela. Usa os mesmos fios SDA e SCL das câmeras.

## Encaixe da impressora

Os fios se ligam sozinhos quando o módulo encosta: 6 pinos no módulo entram em 6 furos na câmera.

| J1 | Liga em |
|---|---|
| 1 e 2: VH, 5 V | entrada USB, fio AWG 22 |
| 3 e 4: GND | entrada USB, fio AWG 22 |
| 5: RX da impressora | GPIO 8 |
| 6: TX da impressora | GPIO 3, por 1 kΩ |

O pino 1 fica do lado da tela.

- **Para pôr:** com a câmera desligada, encoste o módulo por baixo e empurre até dar clique. Dois pares de ímãs puxam a frente e dois dentes prendem as costas.
- **Para tirar:** segure o módulo, empurre a chavinha verde para o lado da seta e puxe reto para baixo.
- **Dois pinos para cada lado da força**, para dividir a corrente da impressora.
- **Confira com o multímetro antes do primeiro encaixe.** Polaridade trocada queima a impressora.
- Os ímãs seguem a regra dos do flash: em cada parte, um com o norte e outro com o sul.

**Impressora: QR701 na versão TTL** (GOOJPRT QR701 TTL ou JP-QR701-TTL), de 5 a 9 V. O painel tem 111 × 65 mm, que é a medida usada na caixa.

- **Não compre a versão RS232.** O sinal dela pode chegar a uns 12 V e queima o ESP. As duas são iguais por fora.
- **Meça antes de ligar no ESP:** com a impressora sozinha nos 5 V, o TXD parado tem de dar perto de 3,3 V contra o GND. Se der 5 V ou negativo, não ligue.
- **O cabo dela tem 5 fios**, que costumam ser GND, RX, TX, DTR e VH. Confira na etiqueta. Eles são emendados nos fios do pé do conector, e o DTR fica solto e isolado.
- **Papel:** rolo térmico de 57 × 30 mm. O 57 × 35 também serve pela ficha. O 57 × 40 não, porque o limite é 39 mm.
- A força da impressora sai direto da entrada USB, com fio grosso. **Nunca pelo pino 5V do ESP.**

## Flash (opcional)

| J3, no teto da câmera (3 pinos, cabo jumper) | Vem de |
|---|---|
| 1: S, sinal | GPIO 38, com 4,7 kΩ para o GND |
| 2: 5 V, no meio | entrada USB |
| 3: GND | entrada USB |

- **Peça:** módulo LED branco de 3 W e 5 V, com 3 pinos (S, + e G) e placa de uns 30 × 23 mm. Meça antes de comprar: o suporte tem 30,6 mm entre os batentes, e há módulos de 35 e de 40 mm, como o Keyestudio KS0010, que não cabem.
- O resistor de 4,7 kΩ deixa o flash apagado enquanto a câmera liga, ou se o ESP reiniciar no meio da foto.
- **Acenda só durante a foto, no máximo 5 segundos.** O LED esquenta e o PLA amolece.
- **Não acenda enquanto imprime.** Os dois juntos podem derrubar o power bank.
- É luz para perto, por volta de 1 metro. Só que o wigglegram deve ficar melhor de 2 a 5 metros, então comece pela luz do dia. As duas distâncias são estimativas: nada foi testado.
- Ímãs: em cada parte, um com o norte para cima e outro com o sul, para o flash só encaixar do lado certo. Confira a posição antes de colar.
- Flash de xenônio não serve: a OV7670 lê a imagem linha por linha, e ele usa alta tensão.

## Cuidados

- Ponha o ESP perto do meio. Na placa compacta ele fica atrás das câmeras 2 e 3. Assim nenhum fio de câmera passa muito de 10 cm, mesmo com as cinco lado a lado. Comece com o XCLK em 10 MHz.
- O encoder vai em 3,3 V, não em 5 V.
- O resistor de 4,7 kΩ em cada PWDN faz as câmeras começarem desligadas. Sem ele, as cinco ligam juntas e brigam pelos fios.
- Compre as câmeras todas do mesmo vendedor, para a cor sair parecida. O código também copia o brilho e as cores da câmera do meio para as outras.
- **Distância:** as lentes ficam a 3,6 cm uma da outra, o dobro das câmeras de wigglegram antigas. De perto, o balanço fica forte demais. Comece com pessoas a uns 2 metros ou mais.
- **Tela de 2,8":** una com um pingo de estanho os dois pontos marcados J1, atrás dela. Ela é ligada em 3,3 V, e sem isso a tela e o cartão ficam com tensão baixa. Depois disso, nunca ligue 5 V nela.
- **Meça o ESP32:** as duas fileiras de pinos têm de estar a 25,4 mm uma da outra. Há placas parecidas com 22,9 mm, que não servem nesta placa perfurada.

## Placa compacta

Para a caixa 13, da tela maior, e as 13 skins de corpo clássico. Mede 17,5 × 3,8 cm (69 × 15 furos), contra 18,2 × 6,2 cm da outra. O ESP32, as câmeras e todos os módulos entram em conectores. Os pinos não mudaram, então o programa é o mesmo.

Mudanças da revisão do circuito, que também valem para a placa maior:

- **Uma rede A09-472J** no lugar de oito resistores de 4,7 kΩ soltos: PWDN das cinco câmeras, SDA, SCL e SD_CS. O SD_CS não tinha resistor antes.
- **47 Ω no XCLK**, perto do ESP, para o sinal chegar limpo às câmeras.
- **100 µF entre 3V3 e GND**, perto da CAM 1, que fica longe do MCP23017.
- **O sinal do flash sai do GPIO 38**, e não mais do MCP23017. Se o ESP reiniciar, o flash apaga sozinho.
- Se as suas câmeras já trazem resistores em SDA e SCL, as cinco juntas pesam no sinal. Se o MCP23017 não responder, tire os de quatro delas.

O passo a passo está em [camera.html](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html). Ela não foi montada nem ligada ainda.

## Ordem de montagem

1. **Uma câmera, tela, encoder e botão.** Já tira foto, salva no cartão e faz sobreposição.
2. **Segunda câmera.** Testa a troca. O [guia da OmniVision](https://www.fdi.ucm.es/profesor/mendias/das/docs/OV7670app.pdf) diz que a câmera solta todos os fios de imagem quando dorme, e o teste 7 confirma isso nas suas. Aqui se mede também o tempo entre fotos (espero de 0,7 a 1,5 s com as cinco, no modo rápido).
3. **As outras três câmeras e o GIF.**
4. **Impressora.**
5. **Flash**, se quiser.
6. **Caixa impressa em 3D.** Cada módulo tem cerca de 35 × 34 mm, então as cinco ocupam uns 18 cm, com 14 cm entre as lentes das pontas.

## Fontes

- [Datasheet da OV7670](https://www.fdi.ucm.es/profesor/mendias/das/docs/OV7670_2006.pdf)
- [Medidas do módulo](https://botland.com.pl/en/camera-to-arduino-and-raspberry-pi/4935-camera-module-ov7670-b-03mpx-640x480px-30fps-waveshare-9828.html)
- [Ficha da JP-QR701-TTL](https://rdiot.tistory.com/147)
- [Manual da CSN-A2](https://cdn-shop.adafruit.com/datasheets/CSN-A2%20User%20Manual.pdf)
- [Módulo LED de 3 W, só para ver a corrente: esse tem 35 mm e não cabe](https://wiltronics.com.au/product/9245/arduino-compatible-high-power-white-led-module)
- [Outro módulo LED de 3 W, com o sinal explicado](https://www.bitsandparts.nl/en/led-board-high-power-white-5v-3w-p1091600)
- A primeira versão, maior e mais cara, está em [antigo/hardware.md](antigo/hardware.md)
