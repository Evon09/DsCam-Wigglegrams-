# Especificação de hardware: câmera multissensor

Versão 0.1, 26/12/2026. Complementa o documento de conceito e responde às questões em aberto da seção 6.

Marcação usada aqui: **[D]** confirmado em datasheet ou página do fabricante, **[C]** calculado neste documento, **[E]** estimativa minha, a medir ou conferir na compra.

## 1. Resumo das decisões

| Questão do conceito | Decisão |
|---|---|
| Aquisição das 5 imagens | Um microcontrolador por câmera. Cada nó captura na própria PSRAM e a placa principal busca as imagens depois, por SPI |
| Sincronização | Sensores partem juntos por um pulso único (TRIG) e a fase é medida pelo VSYNC. Meta: até 2 ms entre câmeras |
| Nó de câmera | Seeed XIAO ESP32S3 Sense, 5 unidades iguais |
| Placa principal | ESP32-S3-DevKitC-1 N16R8 (16 MB flash, 8 MB PSRAM) |
| Tela | LCD 2,8" SPI ILI9341, 320×240, que é exatamente metade de VGA |
| Armazenamento | microSD em SDMMC de 1 bit |
| Botões | 7 em um MCP23017 (I²C) e o disparo direto em um GPIO |
| Alimentação | 1 célula 18650 e módulo IP5306 (carga USB-C e boost de 5 V / 2,4 A) |
| Impressora | 58 mm TTL com bateria própria. A câmera só fornece dados e GND |
| Formatos | JPEG (fotos), GIF (wigglegram), AVI/MJPEG (vídeo) |

### Três mudanças em relação ao conceito

1. **Passo entre lentes: de 18 para 20,32 mm.** O XIAO tem 17,8 mm de largura [D]. A 18 mm sobram 0,2 mm entre placas, sem passagem de ar, e a medida não cai na grade de 2,54 mm da perfurada. Com 8 furos (20,32 mm) sobram 2,5 mm e tudo encaixa. A paralaxe sobe 13%.
2. **O teste de sincronismo vem logo depois da câmera única**, e não na etapa 4. É o único risco capaz de invalidar a arquitetura e custa só mais um XIAO.
3. **A impressora leva a própria bateria.** O IP5306 entrega no máximo 2,4 A [D] e a câmera sozinha pode chegar a 2,1 A de pico [C].

## 2. Arquitetura

![Diagrama de blocos](img/1-blocos.svg)

Os nós rodam todos o mesmo firmware. O CS de cada um define quem ele é. CAM3, a central, também faz o preview, a foto normal, o onion skin e a impressão. Nesses modos as outras quatro dormem.

### Alternativas descartadas

| Alternativa | Por que não |
|---|---|
| Um ESP32-S3 lendo 5 sensores em sequência | A 30 fps, 5 quadros levam cerca de 166 ms. Uma pessoa andando a 2 m se desloca 68 px nesse tempo, contra 6 px de paralaxe por passo [C] |
| 5 barramentos paralelos em um só chip | São cerca de 11 sinais rápidos por câmera. Não há pinos, e a perfurada não suporta |
| FPGA | Resolve o sincronismo, mas exige PCB própria e outra linguagem |
| Um Raspberry Pi por câmera | Funciona (é o caminho do projeto aberto wigglecam), porém é maior, mais caro e consome mais |
| Placas ESP32-S3-CAM com cabo flat longo | **Plano B.** Mantém os 18 mm porque as placas ficam atrás, em pé. Ocupa mais espaço e exige escolher módulos com flat de cerca de 75 mm |

## 3. Sincronização

### Por que 2 ms

Com HFOV suposto de 57° (f ≈ 589 px em VGA) [E], alvo a 2 m e pessoa andando a 1,4 m/s:

| Diferença entre câmeras | Erro na imagem [C] | Efeito |
|---|---|---|
| 1 ms | 0,4 px | invisível |
| 2 ms | 0,8 px | limite adotado |
| 5 ms | 2,1 px | só cenas lentas |
| 33 ms (sensores livres a 30 fps) | 13,6 px | maior que a paralaxe de 6 px |

### O que o sensor permite

O OV5640 aceita disparo externo de exposição pelo pino FREX [D], mas o mapa de pinos do XIAO Sense não expõe esse sinal, nem RESET nem PWDN. Por isso o sincronismo é feito por firmware:

1. Os 5 sensores recebem a mesma configuração: mesmo XCLK, mesmos HTS/VTS (`0x380C` a `0x380F`), modo noturno desligado para a duração do quadro não variar.
2. CAM3 mede a cena. A placa principal copia exposição, ganho e balanço de branco para as outras e trava tudo em manual (`0x3503`, `0x3406`). Sem isso, o wigglegram pisca.
3. A placa principal arma o ALIGN. Os nós põem o sensor em standby (`0x3008`) e ficam esperando.
4. Na borda de subida do TRIG, todos tiram o sensor do standby ao mesmo tempo. A escrita leva cerca de 0,4 ms [C], igual em todos, então se cancela.
5. Cada nó mede a distância entre o seu VSYNC (GPIO38) e o pulso seguinte de TRIG e informa à placa principal.
6. No disparo, o TRIG é dado no meio do quadro. Todos guardam o próximo quadro completo.

Os cristais derivam. Com 20 ppm de diferença [E] são 1,2 ms por minuto [C], então o ALIGN se repete a cada 60 s ou quando a fase medida passar de 1 ms.

**Isto ainda não foi testado.** Não encontrei projeto publicado que faça isso com ESP32 e OV5640. O ponto incerto é quanto varia a retomada do sensor após o standby. Se variar demais, o plano é corrigir a fase aumentando o VTS por um único quadro em cada nó, usando a medida do passo 5.

## 4. Lista de componentes

Só o preço do XIAO foi confirmado na loja do fabricante (US$ 18,90, sem frete nem impostos). Os outros são estimativas [E].

### Fase A: câmera única (cerca de US$ 61)

| Ref. | Item | Qtd | US$ |
|---|---|---|---|
| M1 | ESP32-S3-DevKitC-1 **N16R8** (não N16R8V) | 1 | 12 |
| CAM3 | Seeed XIAO ESP32S3 Sense | 1 | 18,90 |
| DS1 | LCD 2,8" SPI ILI9341 320×240 (tipo MSP2806/2807) | 1 | 10 |
| J_SD | Módulo microSD **3,3 V direto**, sem conversor de nível, e cartão de 32 GB | 1 | 10 |
| U1 | MCP23017-E/SP (DIP-28) com soquete | 1 | 2,50 |
| SW | Botões táteis 6×6 ou 12×12 mm | 8 | 3 |
| | Protoboard, jumpers, resistores, 100 nF | | 5 |

### Fase B: teste de sincronismo (cerca de US$ 21)

| Ref. | Item | Qtd | US$ |
|---|---|---|---|
| CAM2 | Segundo XIAO ESP32S3 Sense, **com o mesmo sensor do primeiro** | 1 | 18,90 |
| U2, U3 | **SN74AHC125N** (DIP-14) | 2 | 2 |

### Fase C: impressora (cerca de US$ 50)

| Ref. | Item | Qtd | US$ |
|---|---|---|---|
| | Impressora térmica 58 mm, TTL, **5–9 V** (CSN-A2 ou equivalente) | 1 | 35 |
| BT2 | 2 × 18650 em série com BMS 2S, fusível 3 A, 1000 µF / 16 V | 1 | 15 |

### Fase D: cinco câmeras e versão portátil (cerca de US$ 79)

| Ref. | Item | Qtd | US$ |
|---|---|---|---|
| CAM1, 4, 5 | XIAO ESP32S3 Sense, mesmo sensor dos anteriores | 3 | 56,70 |
| BT1 | 18650 de 3500 mAh, descarga ≥ 5 A, que aceite carga de 2,1 A, e suporte | 1 | 10 |
| PS1 | Módulo IP5306 com USB-C | 1 | 2 |
| S1, F1 | Chave gangorra ≥ 3 A (KCD11) e fusível 5 A | 1 | 2 |
| | Perfurada 12×8 cm (câmeras) e 9×7 cm (principal) | 2 | 4 |
| D1–D6 | 1N5817 | 6 | |
| C1, C2–C6 | 1000 µF / 10 V e 5 × 100 µF / 10 V | 6 | |
| | IDC 2×8 com flat, JST-XH 2 e 4 vias, barras fêmea 2,54 mm (os últimos três itens juntos) | | 4 |

**Total: cerca de US$ 161 sem a impressora e US$ 211 com ela.** As cinco câmeras são 59% do custo sem impressora.

Ferramentas: multímetro, ferro de solda, paquímetro e um analisador lógico USB de 8 canais, que será muito útil nas fases A e B.

### Cuidados na compra

- **Sensor do XIAO:** a Seeed trocou o OV2640 pelo OV3660 e depois pelo OV5640, e avisa que os lotes podem vir misturados [D]. Misturar sensores estraga cor, campo de visão e sincronismo. Leia o ID do sensor assim que cada placa chegar.
- **74AHC125, não 74AHCT125:** a versão AHCT exige 4,5 a 5,5 V e não serve aqui, a 3,3 V.
- **Chave S1:** as mini chaves deslizantes comuns costumam ser de 0,3 a 0,5 A e não aguentam.
- **Impressora:** alguns modelos de 58 mm pedem 9 a 24 V [D]. Confira se é 5–9 V.

## 5. Circuitos

### 5.1. Alimentação

![Alimentação](img/2-alimentacao.svg)

- **D1 a D6 são obrigatórios.** A Seeed exige diodo entre a fonte externa e o pino 5V do XIAO [D], porque esse pino é ligado ao USB.
- **S1 fica na saída de 5 V**, não na bateria. Assim a câmera carrega desligada.
- **Desligamento automático:** o IP5306 corta a saída com carga abaixo de 45 mA por 32 s [D]. Em sono profundo a câmera desliga sozinha. Para religar, use S1 ou o botão KEY do módulo.
- **Polaridade da bateria:** inverter destrói o IP5306. Use suporte com marcação.
- **LCD:** VCC em 5 V com o jumper J1 aberto. Confira no módulo comprado.

| Consumo no rail de 5 V | Normal | Wigglegram | Pico |
|---|---|---|---|
| Câmeras: 140 mA média, 347 mA na captura [D] | 180 | 700 | 1735 |
| DevKitC-1, Wi-Fi desligado [E] | 80 | 80 | 150 |
| LCD com backlight [E] | 90 | 90 | 100 |
| microSD [E] | 30 | 30 | 150 |
| Lógica [E] | 5 | 5 | 5 |
| **Total (mA)** | **385** | **905** | **2140** |
| **Autonomia com 3500 mAh** [C] | **≈ 5 h** | **≈ 2 h** | |

O pico fica 11% abaixo do limite do IP5306. A folga é pequena, mas os 347 mA da Seeed foram medidos com Wi-Fi transmitindo, que aqui fica desligado. Meça na fase B, com dois nós, antes de comprar os outros três.

### 5.2. Placa principal

![Placa principal](img/3-placa-principal.svg)

| GPIO | Função | GPIO | Função |
|---|---|---|---|
| 1 | VBAT/2 (ADC1) | 13 | PRN_TX |
| 2 | Disparo | 14 | LCD_LED (PWM) |
| 3 | PRN_RX | 15 | CAM_SCK |
| 4 | CS1 | 16 | CAM_MOSI |
| 5 | CS2 | 17 | CAM_MISO |
| 6 | CS3 | 18 | CS5 |
| 7 | CS4 | 21 | TRIG |
| 8 | I²C SDA | 39 | SD_CLK |
| 9 | LCD_DC | 40 | SD_D0 |
| 10 | LCD_CS | 41 | SD_CMD |
| 11 | LCD_MOSI | 42 | I²C SCL |
| 12 | LCD_SCK | 47 | READY |

São 24 pinos usados. Ficam fora: 35 a 37 (PSRAM octal), 19 e 20 (USB), 0, 45 e 46 (strapping), 43 e 44 (console), 38 e 48 (LED RGB, um ou outro conforme a revisão).

- **MCP23017:** use GPA7 e GPB7 só como saída, conforme a revisão de 2022 do datasheet. Endereço 0x20, com A0 a A2 em GND. Os botões usam os pull-ups internos.
- **Backlight:** antes de ligar o GPIO14, meça a corrente do pino LED. Até 5 mA, ligue direto. Acima disso, use um PNP (BC327) no lado de 3,3 V com 1 kΩ na base. Nesse caso a lógica fica invertida.
- **Desacoplamento:** 100 nF junto a U1, U2, U3 e ao microSD, mais 10 µF no microSD.

### 5.3. Placa de câmeras

![Um nó de câmera](img/4-placa-cameras.svg)

| Câmera | CS (pino do J_CAM) | Buffer | OE | A (vem do D9) | Y (vai ao MISO) |
|---|---|---|---|---|---|
| CAM1 | CS1 (11) | U2 | 1 | 2 | 3 |
| CAM2 | CS2 (12) | U2 | 4 | 5 | 6 |
| CAM3 | CS3 (13) | U2 | 10 | 9 | 8 |
| CAM4 | CS4 (14) | U2 | 13 | 12 | 11 |
| CAM5 | CS5 (15) | U3 | 1 | 2 | 3 |

VCC no pino 14 (3V3) e GND no pino 7. Portas livres de U3: OE (4, 10, 13) em 3V3 e entradas (5, 9, 12) em GND.

- **Para que serve o buffer:** a documentação do ESP-IDF não diz se o ESP32-S3 escravo solta o MISO com CS alto, e os relatos em fórum divergem. Com cinco nós no mesmo fio, isso seria um curto entre saídas. O 74AHC125 elimina a dúvida.
- **J_CAM:** 1 GND, 2 SCK, 3 GND, 4 MOSI, 5 GND, 6 MISO, 7 GND, 8 TRIG, 9 GND, 10 READY, 11 a 15 CS1 a CS5, 16 3V3. Cada sinal rápido corre ao lado de um GND.
- **READY:** todos os nós compartilham o fio em dreno aberto. Baixo significa ocupado. A placa principal só inicia uma transferência com a linha alta.
- **Slot microSD dos XIAO:** deixe vazio, porque usa os mesmos pinos D8, D9 e D10.
- **Velocidade:** comece em 5 MHz e suba para 10 MHz. A 10 MHz, cinco JPEG de 50 kB chegam em cerca de 0,25 s [C].

### 5.4. Geometria

![Geometria](img/5-geometria.svg)

As cinco placas ocupam 39 colunas de furos e 99,1 mm. A distância entre as fileiras de pinos do XIAO deve ser de 15,24 mm (6 furos): confira na perfurada antes de soldar. Quem define o alinhamento é a **barra impressa em 3D** que segura as cabeças das câmeras, não a solda.

| Paralaxe por passo [C] | 1 m | 1,5 m | 2 m | 3 m | 5 m |
|---|---|---|---|---|---|
| 20,32 mm | 12,0 px | 8,0 px | 6,0 px | 4,0 px | 2,4 px |
| 18 mm | 10,6 px | 7,1 px | 5,3 px | 3,5 px | 2,1 px |

O melhor efeito deve ficar com o assunto entre 1 e 2 m e o fundo a mais de 3 m.

### 5.5. Impressora

| J_PRN | Sinal | Ligação |
|---|---|---|
| 1 | GND | comum às duas partes |
| 2 | TX da impressora | GPIO3 por 1 kΩ |
| 3 | RX da impressora | GPIO13 |
| 4 | DET | GPB1, ligado a GND dentro do acessório |

- O conector TTL da CSN-A2 traz 3,3 V [D], o que sugere lógica de 3,3 V. **Meça o TX em repouso.** Se der 5 V, troque R3 por 10 kΩ e ponha 20 kΩ do GPIO3 para GND.
- São 384 pontos por linha, 8 pontos/mm [D]. Uma foto de 384×288 tem 13,8 kB e leva 14,4 s a 9600 baud ou 7,2 s a 19200 [C]. A velocidade configurada sai na página de teste: segure o botão FEED.
- A corrente de pico depende de quantos pontos aquecem juntos. O comando `ESC 7` controla isso [D].

## 6. Firmware

ESP-IDF com dois projetos: `node` (igual nas cinco câmeras) e `main`.

| Função | Como |
|---|---|
| Captura | `esp32-camera`, VGA em JPEG, 2 buffers na PSRAM. Fica sempre em VGA para não perder a exposição ao trocar de resolução |
| Preview | JPEG de CAM3 decodificado em meia escala, 320×240, direto na tela |
| Onion skin | Média de dois quadros RGB565 de 320×240, 154 kB cada |
| Wigglegram | Ordem 1-2-3-4-5-4-3-2. Paleta única tirada de CAM3. São 5 quadros codificados e 3 repetidos |
| Vídeo | AVI/MJPEG: só junta os JPEG, sem recodificar |
| Impressão | Reduz para 384×288, aplica Floyd-Steinberg e envia com `GS v 0` |
| Calibração | Deslocamento e rotação de cada câmera medidos uma vez com um padrão impresso e salvos no microSD |

Um quadro VGA em RGB565 ocupa 614 kB. Como os JPEG são decodificados um por vez, os 8 MB de PSRAM sobram.

## 7. Etapas e critérios de avanço

| Etapa | O que montar | Só avance se |
|---|---|---|
| 1. Câmera única | Fase A na protoboard, com um XIAO por SPI. Cada placa no próprio USB, com GND comum | Preview ≥ 10 fps, foto salva no microSD, 7 botões e disparo respondendo |
| 2. **Sincronismo** | Segundo XIAO, U2, TRIG | Diferença ≤ 2 ms em 100 disparos, e o consumo medido cabe na tabela 5.1 |
| 3. Onion skin e GIF | Só firmware | GIF de 5 fotos abre no celular |
| 4. Impressora | Fase C | Foto impressa sem reiniciar a câmera |
| 5. Cinco câmeras | Fase D na perfurada | ≤ 2 ms nas 5, e temperatura aceitável após 15 min em wigglegram |
| 6. Caixa | Barra das lentes primeiro, depois o resto | |

**Como medir a etapa 2:** (a) cada nó informa o tempo entre o VSYNC e o TRIG; (b) para confirmar, fotografe com as duas câmeras uma barra de 10 LEDs que acende um LED por milissegundo. A diferença de posição entre as fotos é o erro, em ms.

Se a etapa 2 falhar mesmo com a correção por VTS, os XIAO continuam úteis: um serve à câmera normal, e o wigglegram fica limitado a cenas paradas até trocar de sensor.

## 8. Riscos

| Risco | Medida |
|---|---|
| Sincronismo pior que 2 ms | Etapa 2, com só 2 câmeras compradas |
| Calor: a Seeed mediu 63,6 °C em uma placa, sem dissipador, após 1 h de vídeo SVGA a 27 °C [D]. Aqui são cinco numa caixa fechada | Wi-Fi desligado, câmeras laterais dormindo fora do wigglegram, dissipadores, aberturas em cima e embaixo |
| Pico de corrente perto do limite | Medir na etapa 2. Se passar, usar um boost de 5 V / 3 A |
| Ruído no SPI | Flat de até 10 cm, GND intercalado, resistores em série, começar em 5 MHz |

### Ainda não confirmado

- Campo de visão real da câmera do XIAO (usei 57°).
- Corrente do LCD, do microSD e do DevKitC-1.
- Atraso do 74AHC125 a 3,3 V, que pode limitar o SPI abaixo de 10 MHz.
- Todos os preços, exceto o do XIAO.

## 9. Fontes

- [XIAO ESP32S3: primeiros passos](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started) e [uso da câmera](https://wiki.seeedstudio.com/xiao_esp32s3_camera_usage/): pinos, dimensões, consumo, temperatura, troca de sensor, diodo no pino 5V
- [Loja Seeed](https://www.seeedstudio.com/Seeed-Studio-XIAO-c-2428.html): preço
- [Datasheet do OV5640](https://cdn.sparkfun.com/datasheets/Sensors/LightImaging/OV5640_datasheet.pdf): FREX, standby, registradores de tempo
- [Datasheet do IP5306](https://done.land/assets/files/ip5306_datasheet.pdf) e [notas de uso](https://done.land/components/power/powersupplies/battery/chargers/charge-discharge/ip5306/)
- [Manual da CSN-A2](https://cdn-shop.adafruit.com/datasheets/CSN-A2%20User%20Manual.pdf) e [impressora DFR0503, 9–24 V](https://wiki.dfrobot.com/dfr0503-en/)
- [SPI escravo no ESP-IDF](https://docs.espressif.com/projects/esp-idf/en/v5.3.4/esp32s3/api-reference/peripherals/spi_slave.html)
- [DevKitC-1 v1.0](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.0.html) e [v1.1](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html)
- [SN74AHC125](https://www.ti.com/product/SN74AHC125) e [GPA7/GPB7 no MCP23017](https://hackaday.com/2023/02/03/mcp23017-went-through-shortage-hell-lost-two-inputs)
- [LCD MSP2807](https://akizukidenshi.com/goodsaffix/msp2807.pdf) e [jumper J1](https://done.land/components/humaninterface/display/tft/ili9341/2.8inch320x240/)
- [wigglecam](https://github.com/photobooth-app/wigglecam): projeto aberto com um Raspberry Pi por câmera
