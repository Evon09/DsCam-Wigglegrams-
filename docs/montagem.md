[English](assembly.md) · **Português**

# Montagem

> [!WARNING]
> Este projeto ainda não foi montado nem testado. Siga com calma, confira cada medida e peça para alguém que entende de eletrônica olhar o circuito antes de ligar.

As mesmas ligações aparecem fio a fio [no circuito interativo](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html). Para ver onde cada peça fica, use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html).

## O que comprar

Os preços estão em [projeto.md](projeto.md#peças).

| Qtd | Item | Observação |
|---|---|---|
| 1 | Placa ESP32-S3 N16R8, 44 pinos | 63 × 28 mm |
| 6 | Módulo OV7670 **sem FIFO**, 18 pinos | 5 e uma de reserva, todas do mesmo vendedor |
| 1 | MCP23017 DIP-28 e soquete de 28 pinos estreito | |
| 1 | Tela TFT 1,8" ST7735, 128 × 160, com leitor SD | 58 × 34 mm |
| 1 | Cartão SD, ou microSD com adaptador | |
| 1 | Encoder KY-040, eixo em D de 6 mm | |
| 1 | Chave tátil 12 × 12 × 7 mm, 4 pinos | botão de foto |
| 1 | Plaquinha USB-C fêmea com resistores de 5,1 kΩ, 14 × 14 mm | entrada de 5 V |
| 5 | Barra de pinos fêmea 2 × 9 | uma por câmera |
| 2 | Barra de pinos fêmea 1 × 22 | para o ESP32 |
| 1 | Capacitor eletrolítico 1000 µF, 10 V, 10 × 16 mm | |
| 1 | Barra de 3 pinos macho, 90 graus | J1, dados da impressora |
| 1 | Conector JST-XH lateral de 2 vias, para placa | J2, força da impressora |
| 1 | **Flash:** módulo LED branco 3 W, 5 V, 3 pinos | cerca de 30 × 23 mm |
| 4 | **Flash:** ímã de neodímio, disco de 10 × 3 mm | |
| 1 | **Flash:** barra de 3 pinos macho, reta | |
| 1 | **Impressora:** QR701 na versão **TTL**, com cabo de 5 vias | nunca a RS232 |
| 1 | **Impressora:** rolo térmico de 57 × 30 mm | o de 57 × 40 não cabe |
| 1 | Cabo USB-C e power bank de 5 V / 3 A | ficam fora da câmera |
| 18 | Parafuso M3 × 8 mm | tela, encoder, aro das lentes, placa e moldura da impressora |
| 4 | Parafuso M3 × 30 mm, cabeça chata | fecham a câmera |
| 4 | Parafuso M3 × 16 mm, cabeça chata | fecham o módulo da impressora |
| 2 | Parafuso M3 × 12 mm, cabeça chata | fecham o flash |
| 1 | Porca de 1/4" | rosca de tripé, na câmera |
| 1 | Parafuso sextavado de 1/4" × 1/2" | prende o módulo da impressora |
|  | Placa perfurada dupla face, 10 × 22 cm | Furos metalizados dos dois lados, passo 2,54 mm. A de uma face só não serve aqui. |
| 7 | Resistor 4,7 kΩ, 1/4 W |  |
| 1 | Resistor 1 kΩ, 1/4 W |  |
| 1 | Diodo 1N5817 |  |
| 1 | Capacitor cerâmico 100 nF (104) |  |
|  | Fio flexível fino, AWG 28 a 30, várias cores | Cerca de 10 m |
|  | Fio AWG 22, vermelho e preto | 0,5 m de cada, para os 5 V |
| 14 | Cabo jumper macho-fêmea, 20 cm | 8 para a tela, 3 para os dados da impressora (J1) e 3 para o conector do flash (J3). Uma tira de 40 dá e sobra. |
| 1 | Cabo JST-XH fêmea de 2 vias, 20 cm, AWG 22 | Já crimpado. Só para a força da impressora (J2): o cabo jumper é fino demais para ela. |
|  | Tubo termorretrátil fino ou fita isolante | Para as emendas do cabo da impressora. |
|  | Estanho fino com fluxo, 0,6 a 0,8 mm |  |
| 1 | Bastão de cola quente |  |
| 1 | Cola instantânea | Uma gota em cada ponta das quatro molduras: botão, cartão, USB-C e flash. |

**Filamento:** cerca de 250 g de branco, 170 g de azul-água transparente e um pouquinho de verde-lima, mais a sobra.

**Ferramentas:** impressora 3D, chave Phillips para M3, ferro de solda, alicate de corte, multímetro, régua e esquadro, serra de arco, furadeira e broca de 3,5 mm, pistola de cola quente, máscara e óculos.

## Antes de começar

### Meça as suas peças antes de imprimir

- Câmera: placa de 34 mm. Lente com 20 mm de altura, a 14,7 mm do meio dos pinos.
- Tela: placa de 58 mm × 34 mm.
- Impressora: painel de 111 mm × 65 mm, com 4 mm na borda longa.
- ESP32: 63 mm × 28 mm.
- Se a sua for diferente, mude a medida no modelo primeiro.

### Imprima primeiro as peças pequenas

- Comece pelo dial, pelo botão e pelas 6 presilhas.
- Teste o dial no eixo do encoder e um M3 em uma presilha.
- Se entrarem bem, imprima as peças grandes.

### Deixe as peças azuis bem transparentes

- Use 100% de preenchimento e camada de 0,28 mm.
- Imprima devagar e uns 10 °C mais quente que o normal.
- Elas ficam translúcidas, tipo gelatina, e não como vidro.
- Teste antes com um quadradinho de 2,4 mm de espessura.

### Corte e fure a placa perfurada

- Corte em 18,2 × 6,2 cm. Use máscara e óculos: o pó da placa faz mal.
- Marque os quatro furos perto da borda de baixo.
- Fure com broca de 3,5 mm, com madeira por baixo.

## Placa

### 1. Solde as duas barras do ESP32

- Elas ficam no verso da placa.
- A de baixo vai na primeira linha livre abaixo dos pinos das câmeras.
- A de cima fica 10 furos acima dela.
- Deixe o ESP32 encaixado nelas enquanto solda, para ficarem retas.

### 2. Solde as cinco barras das câmeras

- Elas ficam na frente da placa, a CAM 3 no centro.
- Conte 14 furos do centro de uma ao centro da outra.
- Solde um pino, confira se está reta, depois solde o resto.

### 3. Solde o resto no verso

- Soquete do MCP23017, ainda sem o chip.
- Capacitor deitado: a faixa clara é o GND.
- J1: 3 pinos em 90 graus, com as pontas para baixo.
- J2: conector branco de 2 vias, com a boca para baixo.

### 4. Ligue 3V3 e GND

- ESP 3V3: pinos 1 e 17 das cinco câmeras, 9 e 18 do MCP.
- ESP GND: pino 2 das câmeras, 10, 15, 16 e 17 do MCP.
- 100 nF entre os pinos 9 e 10 do MCP.
- Siga os nomes escritos na sua câmera. Vista pelo verso, a ordem espelha.

### 5. Ligue os 12 fios de imagem

- D0 a D3: GPIO 4, 5, 6, 7 nos pinos 16, 15, 14, 13.
- D4 a D7: GPIO 15, 16, 17, 18 nos pinos 12, 11, 10, 9.
- XCLK: GPIO 1 no 8. PCLK: GPIO 2 no 7.
- VSYNC: GPIO 42 no 5. HREF: GPIO 41 no 6.
- Cada fio passa pelas cinco câmeras.

### 6. Ligue SDA e SCL

- SDA: GPIO 40 no pino 4 das câmeras e 13 do MCP.
- SCL: GPIO 39 no pino 3 das câmeras e 12 do MCP.
- Um resistor de 4,7 kΩ de cada fio para 3V3.

### 7. Ligue o PWDN de cada câmera

- Pinos 21, 22, 23, 24 e 25 do MCP, na ordem CAM 1 a CAM 5.
- Vão no pino 18 de cada câmera, um fio só para cada.
- Um resistor de 4,7 kΩ de cada fio para 3V3.

### 8. Ligue os conectores da impressora

- J2: pino 1 nos 5 V, pino 2 no GND, com fio grosso.
- O pino 1 do J1 é o mais longe do J2.
- J1: pino 1 no GPIO 3, passando pelo resistor de 1 kΩ.
- Pino 2 no GPIO 8, pino 3 no GND.
- Capacitor entre 5 V e GND.

### 9. Ligue os 5 V ao ESP32

- Fio grosso da entrada USB-C para os 5 V e o GND da placa.
- Dos 5 V ao pino 5V do ESP, passe pelo diodo 1N5817.
- A faixa do diodo fica do lado do ESP.

### 10. Ligue a tela

- A ponta fêmea do cabo jumper entra nos 8 pinos. A ponta macho é soldada na placa.
- VCC e LED em 3V3, GND no GND.
- SCK: GPIO 12. SDA: GPIO 11. A0: GPIO 14. CS: GPIO 10. RESET: pino 1 do MCP.
- Nos 4 furos do cartão, solde fios finos.
- SD_SCK: 12. SD_MOSI: 11. SD_MISO: 13. SD_CS: 9.

### 11. Solde os fios do encoder e do botão

- Encoder: CLK no GPIO 47, DT no GPIO 21, SW no pino 3 do MCP.
- O + do encoder vai em 3V3, nunca em 5 V.
- Botão: um lado no pino 2 do MCP, o outro no GND.
- Use dois pinos em diagonal na chave.

### 12. Procure curtos antes de ligar

- Tudo desligado, sem ESP, chip nem câmeras.
- Multímetro no apito: 5 V com GND e 3V3 com GND não podem apitar.
- Confira cada fio da lista de ponta a ponta.

## Testes

### 13. Teste com uma câmera

- Encaixe o chip MCP23017, o ESP32 e só a CAM 3.
- Programe pela porta USB do ESP. O programa da câmera ainda precisa ser escrito.
- Teste PSRAM, tela, cartão, encoder, botão e a imagem.
- Ao programar pelo ESP, deixe o power bank desligado.

### 14. Teste com duas câmeras

- Encaixe a CAM 2 e alterne entre as duas várias vezes.
- Imagem limpa nas duas: siga em frente.
- Riscos ou falhas: pare aqui, antes de fechar a caixa.

### 15. Encaixe as outras três câmeras

- Tire uma sequência com as cinco.
- Tire a película das lentes.

## Câmera

### 16. Monte o aro e o painel das lentes

- Ponha o aro na frente e o painel dentro dele.
- Quatro M3 × 8 mm, por dentro, puxam os dois.
- Aperte só até encostar: a rosca é no plástico.

### 17. Monte a placa na frente

- As lentes entram nos cinco furos do aro.
- Confira por fora se estão centradas.
- Quatro M3 × 8 mm na borda de baixo.

### 18. Prepare o encaixe do flash

- Cole os dois ímãs por dentro do teto, um com o lado norte para cima e o outro com o sul.
- Sem saber qual é qual, tudo bem: basta um puxar e o outro empurrar um terceiro ímã.
- Passe os fios da capinha fêmea de 3 jumpers pelo furo oval, de cima para baixo.
- Ela fica no bloco do teto, com a boca para cima. Cole.
- Corte as outras pontas e solde na placa: pino 4 do MCP, 5 V no meio e GND.
- Com os 5 V no meio, o flash virado não queima nada.

### 19. Ponha a porca de 1/4 na traseira

- Ela cai no encaixe sextavado do piso.
- Um pingo de cola quente segura, sem entrar na rosca.

### 20. Monte o botão de foto

- Ponha a moldura redonda no furo, por fora.
- Teste o botão por dentro: gire a moldura até ele correr sem raspar.
- Cole só a moldura, com duas gotinhas, e espere secar.
- Ponha o botão por dentro e deslize a chave por baixo até passar o ressalto.
- Aperte algumas vezes: tem de dar clique.

### 21. Monte a tela

- Vidro para fora, com a boca do cartão para cima.
- Quatro presilhas, com M3 × 8 mm.

### 22. Cole as molduras do cartão e do flash

- A curta entra no furo do flash, em volta da capinha preta.
- A comprida entra no furo do cartão, com a fenda do lado da tela.
- Ponha um cartão antes de colar: ele tem de descer até o leitor.
- Uma gota de cola instantânea em cada ponta, com a janela aberta.

### 23. Monte o encoder

- O eixo sai pelo furo redondo.
- Duas presilhas, com M3 × 8 mm.

### 24. Encaixe a entrada USB-C

- Ela vai na prateleira, com a boca virada para o furo da lateral.
- Ponha a moldura por fora: ela centra a entrada.
- Teste com um cabo, que tem de entrar até o fim.
- Fixe a placa com cola quente e a moldura com cola instantânea.

### 25. Feche a câmera

- Dobre os fios para longe das lentes, das torres e da borda.
- Teste tudo mais uma vez com a caixa encostada.
- Quatro M3 × 30 mm de cabeça chata.
- Depois de fechar, a porta USB do ESP fica por dentro.

### 26. Ponha o dial e o cartão

- Alinhe o lado chato do eixo e empurre o dial.
- Ele tem de apertar e dar clique.
- O cartão desce pela fenda da moldura. Se travar, vire-o: não force.

## Flash (opcional)

### 27. Monte os pinos e os ímãs do flash

- Solde 3 fios de 8 cm na parte curta dos pinos: S, 5 V no meio e GND.
- Os pinos descem pelo pé oval. Pingue cola quente em volta.
- Deixe os ímãs grudarem nos da câmera, com o plástico no meio, e marque o lado de cima.
- Cole cada um no seu buraco com esse mesmo lado para cima.

### 28. Ponha o LED e feche o flash

- Solde os fios em S, + e G da plaquinha do LED. Leia os nomes na sua.
- O LED fica virado para a janela fina. Um pingo de cola quente em cada canto.
- Dois M3 × 12 mm de cabeça chata fecham a tampa.

### 29. Encaixe o flash na câmera

- Ele gruda sozinho. Para tirar, puxe para cima.
- No programa, deixe aceso só na hora da foto, no máximo uns 5 segundos.
- Aceso direto, o LED esquenta e amolece o PLA.
- Não acenda o flash enquanto imprime: os dois juntos pedem corrente demais.

## Módulo da impressora (opcional)

### 30. Monte a roda de aperto do módulo

- Encaixe a cabeça do parafuso na roda.
- Ponha a roda antes da impressora: depois não passa mais.
- O parafuso sobe pelo furo de cima.

### 31. Confira o sinal da impressora

- Veja na etiqueta ou no manual a ordem dos 5 fios e se aceita 5 V.
- Na QR701 costumam ser GND, RX, TX, DTR e VH.
- Ligue-a sozinha nos 5 V e meça o TX parado contra o GND.
- Perto de +3,3 V: pode seguir.
- +5 V ou negativo: não ligue no ESP. Negativo é a versão RS232, a errada.

### 32. Prepare o cabo da impressora

- Corte a ponta solta do cabo de 5 vias.
- Emende TX, RX e GND na ponta macho de 3 jumpers.
- VH vai no fio vermelho do cabo do J2. O GND vai também no fio preto.
- O DTR fica solto.
- Solde e isole cada emenda, e também a ponta do DTR.

### 33. Monte a impressora

- Ela entra pela frente do módulo. Recolha as travas cinza das pontas.
- A moldura azul prende as bordas longas, com a boca dela do lado da dobradiça.
- Quatro M3 × 8 mm, apertados por dentro.
- Confira se a porta do papel abre toda.

### 34. Encaixe o cabo da impressora

- O conector branco de 5 vias entra na traseira dela.
- Se ele bater na tampa, aumente a profundidade da tampa no modelo.
- Arrume a sobra do cabo longe da roda.
- Passe os jumpers e o cabo do J2 pela janela de cima.

### 35. Feche o módulo

- A roda aparece pela fenda da tampa.
- Quatro M3 × 16 mm de cabeça chata.

### 36. Ligue os cabos J1 e J2

- Com tudo desligado, encaixe cada um na sua boca oval, embaixo da câmera.
- J1: os 3 jumpers. A seta na caixa mostra o pino 1.
- Pino 1 é o TX da impressora, pino 2 o RX, pino 3 o GND.
- Jumper não tem lado certo: confira e junte os 3 com fita.
- J2 é a força, com 2 fios. Polaridade trocada queima a impressora.

### 37. Junte a câmera e o módulo

- Guie a sobra dos cabos para dentro do módulo.
- Os dois pinos entram nos furos.
- Gire a roda até firmar.
- Sem o módulo, a mesma rosca serve para tripé.
