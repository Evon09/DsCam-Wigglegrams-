[English](assembly.md) · **Português**

# Montagem

> [!WARNING]
> Este projeto ainda não foi montado nem testado. Siga com calma, confira cada medida e peça para alguém que entende de eletrônica olhar o circuito antes de ligar.

> [!NOTE]
> Este guia é da caixa 12, com a tela de 1,8" e a placa de 18,2 × 6,2 cm. Os arquivos para imprimir essa caixa estão em [versoes/12-menos-parafusos/3d](../versoes/12-menos-parafusos/3d). A caixa atual, a 13, da tela de 2,8", e as 13 skins de corpo clássico aceitam uma placa bem menor, de 17,5 × 3,8 cm, com tudo em conectores: siga o [passo a passo em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html). Os pinos são os mesmos nas duas.

Para ver esta placa fio a fio, abra a [bancada antiga](https://evon09.github.io/DsCam-Wigglegrams-/docs/antigo/bancada.html). Para ver onde cada peça fica, use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html).

## O que comprar

Os preços estão em [projeto.md](projeto.md#peças).

| Qtd | Item | Observação |
|---|---|---|
| 1 | Placa ESP32-S3 N16R8, 44 pinos | 63 × 28 mm, com 25,4 mm entre as duas fileiras de pinos |
| 6 | Módulo OV7670 **sem FIFO**, 18 pinos | 5 e uma de reserva, todas do mesmo vendedor |
| 1 | MCP23017 DIP-28 e soquete de 28 pinos estreito | |
| 1 | Tela TFT 1,8" ST7735, 128 × 160, com leitor SD | 58 × 34 mm, só na caixa 12. A caixa 13 e as skins usam a de 2,8" ILI9341, de 86 × 50 mm |
| 1 | Cartão SD, ou microSD com adaptador | |
| 1 | Encoder KY-040, eixo em D de 6 mm | |
| 1 | Chave tátil 12 × 12 × 7 mm, 4 pinos | botão de foto |
| 1 | Plaquinha USB-C fêmea com resistores de 5,1 kΩ, 14 × 14 mm | entrada de 5 V |
| 5 | Barra de pinos fêmea 2 × 9 | uma por câmera |
| 2 | Barra de pinos fêmea 1 × 22 | para o ESP32 |
| 1 | Capacitor eletrolítico 1000 µF, 10 V, 10 × 16 mm | |
| 1 | Barra de pinos fêmea 1 × 6, 8,5 mm de altura | J1, encaixe da impressora |
| 1 | **Flash:** módulo LED branco 3 W, 5 V, 3 pinos | no máximo 30 × 23 mm |
| 4 | **Flash:** ímã de neodímio, disco de 10 × 3 mm | |
| 1 | **Flash:** barra de 3 pinos macho, reta | |
| 1 | **Impressora:** QR701 na versão **TTL**, com cabo de 5 vias | nunca a RS232 |
| 1 | **Impressora:** barra de 6 pinos macho, reta | passo 2,54 mm, encaixa no J1 |
| 4 | **Impressora:** ímã de neodímio, disco de 10 × 3 mm | iguais aos do flash |
| 1 | **Impressora:** rolo térmico de 57 × 30 mm | o de 57 × 40 não cabe |
| 1 | Cabo USB-C e power bank de 5 V / 3 A | ficam fora da câmera |
| 10 | Parafuso M3 × 8 mm | tela, encoder, aro das lentes, placa e moldura da impressora |
| 2 | Parafuso M3 × 30 mm, cabeça chata | fecham a câmera por baixo |
| 3 | Parafuso M3 × 16 mm, cabeça chata | 2 no módulo da impressora e 1 no flash |
| 1 | Porca de 1/4" | rosca de tripé, na câmera |
|  | Placa perfurada dupla face, 10 × 22 cm | Furos metalizados dos dois lados, passo 2,54 mm. A de uma face só não serve aqui. |
| 9 | Resistor 4,7 kΩ, 1/4 W | 5 nas câmeras, SDA, SCL, cartão e flash |
| 1 | Resistor 47 Ω, 1/4 W | no XCLK |
| 1 | Capacitor eletrolítico 100 µF, 10 V | de 3V3 para GND, perto da CAM 1 |
| 1 | Resistor 1 kΩ, 1/4 W |  |
| 1 | Diodo 1N5817 |  |
| 1 | Capacitor cerâmico 100 nF (104) |  |
|  | Fio flexível fino, AWG 28 a 30, várias cores | Cerca de 10 m |
|  | Fio AWG 22, vermelho e preto | 0,7 m de cada, para os 5 V e a força da impressora |
| 11 | Cabo jumper macho-fêmea, 20 cm | 8 para a tela e 3 para o conector do flash (J3). Uma tira de 40 dá e sobra. |
|  | Tubo termorretrátil fino ou fita isolante | Para as emendas do cabo da impressora. |
|  | Estanho fino com fluxo, 0,6 a 0,8 mm |  |
| 1 | Bastão de cola quente |  |
| 1 | Cola instantânea | Uma gota em cada ponta das cinco molduras (botão, cartão, USB-C, flash e impressora) e em volta do pé do conector. |

**Filamento:** cerca de 250 g de branco, 220 g de azul-água transparente e um pouquinho de verde-lima, mais a sobra.

**Ferramentas:** impressora 3D, chave Phillips para M3, ferro de solda, alicate de corte, multímetro, régua e esquadro, serra de arco, furadeira e broca de 3,5 mm, pistola de cola quente, máscara e óculos.

## Antes de começar

### Meça as suas peças antes de imprimir

- Câmera: placa de 34 mm. Lente com 20 mm de altura, a 14,7 mm do meio dos pinos.
- Tela: placa de 58 mm × 34 mm.
- Impressora: painel de 111 mm × 65 mm, com 4 mm na borda longa.
- ESP32: 63 mm × 28 mm.
- Se a sua for diferente, mude a medida no modelo primeiro.

### Imprima primeiro as peças pequenas

- Comece pelo dial, pelo botão e pelas 4 presilhas.
- Teste o dial no eixo do encoder e um M3 em uma presilha.
- Se entrarem bem, imprima as peças grandes.

### Deixe as peças azuis bem transparentes

- Use 100% de preenchimento e camada de 0,2 mm. Nas duas tampas, a da câmera e a do módulo, isso é obrigatório: os ganchos precisam ser maciços.
- Imprima devagar e uns 10 °C mais quente que o normal.
- Elas ficam translúcidas, tipo gelatina, e não como vidro.
- Teste antes com um quadradinho de 2,4 mm de espessura.

### Corte e fure a placa perfurada

- Corte em 18,2 × 6,2 cm. Use máscara e óculos: o pó da placa faz mal.
- Marque os dois furos, um em cada ponta da borda de baixo.
- Fure com broca de 3,5 mm, com madeira por baixo.

## Placa

### 1. Solde as duas barras do ESP32

- Elas ficam no verso da placa.
- A de baixo vai na primeira linha livre abaixo dos pinos das câmeras.
- A de cima fica 10 furos acima dela.
- Meça antes: as duas fileiras de pinos do ESP têm de estar a 25,4 mm. Com 22,9 mm não serve.
- Deixe o ESP32 encaixado nelas enquanto solda, para ficarem retas.

### 2. Solde as cinco barras das câmeras

- Elas ficam na frente da placa, a CAM 3 no centro.
- Conte 14 furos do centro de uma ao centro da outra.
- Solde um pino, confira se está reta, depois solde o resto.

### 3. Solde o resto no verso

- Soquete do MCP23017, ainda sem o chip.
- Capacitor deitado: a faixa clara é o GND.
- Deixe livres as duas fileiras de furos de baixo, no meio da placa: o encaixe da impressora passa ali.

### 4. Ligue 3V3 e GND

- ESP 3V3: pinos 1 e 17 das cinco câmeras, 9 e 18 do MCP.
- ESP GND: pino 2 das câmeras, 10, 15, 16 e 17 do MCP.
- 100 nF entre os pinos 9 e 10 do MCP.
- 100 µF entre 3V3 e GND, perto da CAM 1. A faixa clara é o GND.
- Siga os nomes escritos na sua câmera. Vista pelo verso, a ordem espelha.

### 5. Ligue os 12 fios de imagem

- D0 a D3: GPIO 4, 5, 6, 7 nos pinos 16, 15, 14, 13.
- D4 a D7: GPIO 15, 16, 17, 18 nos pinos 12, 11, 10, 9.
- XCLK: GPIO 1 no 8, passando pelo resistor de 47 Ω, perto do ESP. PCLK: GPIO 2 no 7.
- VSYNC: GPIO 42 no 5. HREF: GPIO 41 no 6.
- Cada fio passa pelas cinco câmeras. Solde primeiro só até as CAM 2 e 3, e deixe as outras para depois do teste com duas.

### 6. Ligue SDA e SCL

- SDA: GPIO 40 no pino 4 das câmeras e 13 do MCP.
- SCL: GPIO 39 no pino 3 das câmeras e 12 do MCP.
- Um resistor de 4,7 kΩ de cada fio para 3V3.

### 7. Ligue o PWDN de cada câmera

- Pinos 21, 22, 23, 24 e 25 do MCP, na ordem CAM 1 a CAM 5.
- Vão no pino 18 de cada câmera, um fio só para cada.
- Um resistor de 4,7 kΩ de cada fio para 3V3.

### 8. Solde os fios da impressora

- Quatro fios de 12 cm. A outra ponta vai no conector J1, mais adiante.
- 5 V e GND: fio grosso, AWG 22.
- RX da impressora: GPIO 8.
- TX da impressora: GPIO 3, passando pelo resistor de 1 kΩ.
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
- Um resistor de 4,7 kΩ do SD_CS para 3V3.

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
- Prepare o Arduino IDE como está em [códigos de teste](../codigo/README.pt.md). Use a porta UART do ESP.
- Grave os testes 1 a 6, um de cada vez: [01-esp](../codigo/01-esp/01-esp.ino), [02-tela](../codigo/02-tela/02-tela.ino), [03-cartao](../codigo/03-cartao/03-cartao.ino), [04-expansor](../codigo/04-expansor/04-expansor.ino), [05-encoder-e-botao](../codigo/05-encoder-e-botao/05-encoder-e-botao.ino) e [06-uma-camera](../codigo/06-uma-camera/06-uma-camera.ino).
- Ao programar pelo ESP, deixe o power bank desligado.

### 14. Teste com duas câmeras

- Encaixe a CAM 2 e grave [07-duas-cameras](../codigo/07-duas-cameras/07-duas-cameras.ino). Ele alterna entre as duas 100 vezes.
- Imagem limpa nas duas: siga em frente.
- Riscos ou falhas: pare aqui, antes de soldar o resto.

### 15. Encaixe as outras três câmeras

- Desligue tudo e solde os fios de imagem das CAM 1, 4 e 5. Procure curtos de novo.
- Grave [08-cinco-cameras](../codigo/08-cinco-cameras/08-cinco-cameras.ino) e tire uma sequência com as cinco.
- Depois grave [09-energia](../codigo/09-energia/09-energia.ino) e deixe 10 minutos no power bank.
- Tire a película das lentes.
- Acerte o foco no teste 8: aperte o encoder para ampliar e gire cada lente até um texto a 2 metros ficar nítido. Trave com um pingo de cola quente. Com a caixa fechada não dá mais.

## Câmera

### 16. Monte o aro e o painel das lentes

- Ponha o aro na frente e o painel dentro dele.
- Cole o anel verde no furo do meio com uma gotinha de cola instantânea. Deixe secar com a janela aberta: o vapor embaça as lentes, que entram depois.
- Os dois pinos do painel entram nos furos do meio.
- Dois M3 × 8 mm, por dentro, puxam os dois.
- Aperte só até encostar: a rosca é no plástico.

### 17. Ponha a porca e os ímãs na frente

- A porca de 1/4" cai no encaixe sextavado do piso, embaixo da lente do meio. É a rosca do tripé.
- Os ímãs entram nos dois furos redondos ao lado: um com o norte para baixo e o outro com o sul.
- Sem saber qual é qual, tudo bem: basta um puxar e o outro empurrar um terceiro ímã.
- Um pingo de cola quente segura cada um, sem entrar na rosca.

### 18. Monte a placa na frente

- As lentes entram nos cinco furos do aro.
- Confira por fora se estão centradas.
- Dois M3 × 8 mm nas pontas da borda de baixo. No meio ela só apoia.

### 19. Prepare o encaixe do flash

- Cole os dois ímãs por dentro do teto, um com o lado norte para cima e o outro com o sul.
- Sem saber qual é qual, tudo bem: basta um puxar e o outro empurrar um terceiro ímã.
- Passe os fios da capinha fêmea de 3 jumpers pelo furo oval, de cima para baixo.
- Ela fica no bloco do teto, com a boca para cima. Cole.
- Corte as outras pontas e solde na placa: GPIO 38 do ESP, 5 V no meio e GND.
- Um resistor de 4,7 kΩ do GPIO 38 para o GND.
- Com os 5 V no meio, o flash virado não queima nada.

### 20. Prepare o encaixe da impressora

- Cole a moldura oval no furo de baixo, por fora.
- O J1 é a barra fêmea de 6 pinos. O pino 1 fica do lado da tela.
- Una as pernas 1 e 2 (5 V) e as pernas 3 e 4 (GND), cada par com o seu fio grosso. Na 5 vai o RX e na 6 o TX.
- Desça o conector por dentro, com a boca para baixo, até as costas ficarem rentes ao fundo da moldura.
- Cole em volta e isole as pernas.

### 21. Monte o botão de foto

- Ponha a moldura redonda no furo, por fora.
- Teste o botão por dentro: gire a moldura até ele correr sem raspar.
- Cole só a moldura, com duas gotinhas, e espere secar.
- Ponha o botão por dentro e deslize a chave por baixo até passar o ressalto.
- Aperte algumas vezes: tem de dar clique.

### 22. Monte a tela

- Vidro para fora, com a boca do cartão para cima.
- Entre com a tela inclinada: a borda de baixo vai primeiro, debaixo dos dois ganchos. Depois encoste em cima.
- Duas presilhas em cima, com M3 × 8 mm. Para tirar a tela, solte só elas.

### 23. Cole as molduras do cartão e do flash

- A curta entra no furo do flash, em volta da capinha preta.
- A comprida entra no furo do cartão, com a fenda do lado da tela.
- Ponha um cartão antes de colar: ele tem de descer até o leitor.
- Uma gota de cola instantânea em cada ponta, com a janela aberta.

### 24. Monte o encoder

- O eixo sai pelo furo redondo.
- Duas presilhas, com M3 × 8 mm.

### 25. Encaixe a entrada USB-C

- Ela vai na prateleira, com a boca virada para o furo da lateral.
- Ponha a moldura por fora: ela centra a entrada.
- Teste com um cabo, que tem de entrar até o fim.
- Fixe a placa com cola quente e a moldura com cola instantânea.

### 26. Feche a câmera

- Dobre os fios para longe das lentes, das torres e dos dois ganchos de cima.
- Teste tudo mais uma vez com a caixa encostada.
- Incline a traseira uns 15 graus, encaixe os dois ganchos de cima e baixe a parte de baixo até fechar.
- Dois M3 × 30 mm de cabeça chata, embaixo.
- Para abrir, faça ao contrário: solte os dois parafusos e puxe por baixo. Nunca puxe por cima, que quebra os ganchos.
- Depois de fechar, a porta USB do ESP fica por dentro.

### 27. Ponha o dial e o cartão

- Alinhe o lado chato do eixo e empurre o dial.
- Ele tem de apertar e dar clique.
- O cartão desce pela fenda da moldura. Se travar, vire-o: não force.

## Flash (opcional)

### 28. Monte os pinos e os ímãs do flash

- Solde 3 fios de 8 cm na parte curta dos pinos: S, 5 V no meio e GND.
- Os pinos descem pelo pé oval. Pingue cola quente em volta.
- Deixe os ímãs grudarem nos da câmera, com o plástico no meio, e marque o lado de cima.
- Cole cada um no seu buraco com esse mesmo lado para cima.

### 29. Ponha o LED e feche o flash

- Solde os fios em S, + e G da plaquinha do LED. Leia os nomes na sua.
- O LED fica virado para a janela fina. Um pingo de cola quente em cada canto.
- Encoste a tampa 2 mm para o lado do parafuso e deslize até alinhar: o gancho prende a outra ponta.
- Um M3 × 16 mm de cabeça chata fecha.

### 30. Encaixe o flash na câmera

- Ele gruda sozinho. Para tirar, puxe para cima.
- Teste com [11-flash](../codigo/11-flash/11-flash.ino). Ele acende meio segundo e apaga sozinho. Nunca passe de 5 segundos.
- Aceso direto, o LED esquenta e amolece o PLA.
- Não acenda o flash enquanto imprime: os dois juntos pedem corrente demais.

## Módulo da impressora (opcional)

### 31. Monte o pé do conector e os ímãs

- Una os pinos 1 e 2 (5 V) e os pinos 3 e 4 (GND), do lado curto, cada par com um fio AWG 22 de 10 cm. Nos pinos 5 (RX) e 6 (TX) vai fio fino.
- A barra entra por baixo do pé, com os pinos compridos para cima.
- Cole o pé por dentro do módulo, com o pino 1 do lado da tela da câmera.
- Deixe os ímãs grudarem nos da câmera, com o plástico no meio, e marque o lado de cima.
- Cole cada um no seu buraco com esse lado para cima.

### 32. Confira o sinal da impressora

- Veja na etiqueta ou no manual a ordem dos 5 fios e se aceita 5 V.
- Na QR701 costumam ser GND, RX, TX, DTR e VH.
- Ligue-a sozinha nos 5 V e meça o TX parado contra o GND.
- Perto de +3,3 V: pode seguir.
- +5 V ou negativo: não ligue no ESP. Negativo é a versão RS232, a errada.

### 33. Prepare o cabo da impressora

- Corte a ponta solta do cabo de 5 vias.
- Emende nos fios do pé: VH nos pinos 1 e 2, GND nos pinos 3 e 4, RX no 5 e TX no 6.
- O DTR fica solto.
- Solde e isole cada emenda, e também a ponta do DTR.

### 34. Monte a impressora

- Ela entra pela frente do módulo. Recolha as travas cinza das pontas.
- A moldura azul prende as bordas longas, com a boca dela do lado da dobradiça.
- Os quatro pinos da moldura entram nos furos dos cantos. Dois M3 × 8 mm, apertados por dentro.
- Confira se a porta do papel abre toda.

### 35. Encaixe o cabo da impressora

- O conector branco de 5 vias entra na traseira dela.
- Se ele bater na tampa, aumente a profundidade da tampa no modelo.
- Prenda a sobra do cabo num canto, longe da trava.

### 36. Ponha a trava e feche o módulo

- A trava verde entra por dentro, e os dois dentes sobem pelas fendas.
- Incline a tampa e encaixe primeiro os dois ganchos de baixo. Feche para cima, com a chavinha saindo pela janela. A ponta de cada mola entra entre dois pinos da tampa.
- Dois M3 × 16 mm de cabeça chata, em cima.
- Empurre a chavinha para o lado da seta: ela tem de voltar sozinha.

### 37. Confira os pinos antes de encaixar

- Tudo desligado. Multímetro no apito, do cabo da impressora até o pé: VH nos pinos 1 e 2, GND nos 3 e 4, RX no 5 e TX no 6.
- Pino 2 com pino 3 não pode apitar.
- Ligue só a câmera e meça o J1: 5 V nos furos 1 e 2, do lado da tela, contra os furos 3 e 4.
- Polaridade trocada queima a impressora.

### 38. Encaixe a impressora na câmera

- Com a câmera desligada, encoste o módulo por baixo e empurre até dar clique.
- Os ímãs puxam a frente e os fios se ligam sozinhos.
- Teste com [10-impressora](../codigo/10-impressora/10-impressora.ino). Com tudo montado, grave [12-camera-completa](../codigo/12-camera-completa/12-camera-completa.ino).
- Para tirar, segure o módulo, empurre a chavinha verde para o lado da seta e puxe reto para baixo.
- Sem o módulo, a rosca da frente serve para tripé.
