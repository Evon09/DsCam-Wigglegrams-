/* Passo a passo em 3D: junta a placa detalhada (placa3d.js) com o modelo da câmera (ver3d.js, versão 13).
   Cada texto vem em par [português, inglês]. */
(() => {
const T = window.THREE, Q = window.PLACA, { furo } = Q, en = window.lingua === 'en', L = p => Array.isArray(p) ? p[en ? 1 : 0] : p;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- nomes ---------- */
const PC = { ESP: ['ESP', 'ESP'], MCP: ['MCP', 'MCP'], RN1: ['Rede', 'Network'], R1: ['47 Ω', '47 Ω'], R2: ['1 kΩ', '1 kΩ'], R3: ['4,7 kΩ', '4.7 kΩ'], D1: ['Diodo', 'Diode'], C1: ['1000 µF', '1000 µF'], C2: ['100 nF', '100 nF'], C3: ['100 µF', '100 µF'], J5V: ['Borne USB', 'USB terminal'], JIMP: ['Borne impressora', 'Printer terminal'], JBOT: ['Barra botão', 'Button header'], JENC: ['Barra encoder', 'Encoder header'], JFLA: ['Barra flash', 'Flash header'], JSD: ['Barra cartão', 'Card header'], JTELA: ['Barra tela', 'Screen header'], JDAD: ['Barra dados', 'Data header'] };
const pino = p => { const n = String(p.nome).replace("'", ''); if (/^CAM/.test(p.peca)) return `CAM ${p.peca[3]} ${Q.OV[n - 1]}`; const a = L(PC[p.peca]); return p.peca === 'ESP' ? `ESP ${n === 'G' ? 'GND' : n}` : /^(MCP|RN1)$/.test(p.peca) ? `${a} ${en ? 'pin' : 'pino'} ${n}` : /^(R\d|C2)$/.test(p.peca) ? a : p.peca === 'D1' ? `${a} ${n === 'K' ? (en ? 'stripe' : 'faixa') : (en ? 'plain end' : 'sem faixa')}` : `${a} ${n}`; };
const REDE = { XCLKB: 'XCLK', '5VE': en ? '5V to the ESP' : '5V do ESP', TXDE: 'TXD', SDCS: 'SD_CS', FOTO: en ? 'Photo button' : 'Botão de foto', FLASH: 'Flash', PW1: 'PWDN 1', PW2: 'PWDN 2', PW3: 'PWDN 3', PW4: 'PWDN 4', PW5: 'PWDN 5', CLK: 'Encoder CLK', DT: 'Encoder DT', SW: 'Encoder SW', RST: en ? 'Screen RESET' : 'RESET da tela' }, rede = r => REDE[r] || r;
const cam = f => /^CAM/.test(f.a.peca) || /^CAM/.test(f.b.peca), das = (...n) => f => cam(f) && !f.trilha && n.includes(f.rede), resto = (...n) => f => !cam(f) && !f.grosso && !f.trilha && n.includes(f.rede);
const corte = f => Math.ceil((f.mm + 15) / 5) / 2, num = v => en ? String(v) : String(v).replace('.', ','), tipo = f => f.trilha ? L(['trilha', 'track']) : Q.pontes.includes(f) ? L(['solda', 'solder']) : `jumper ${num(corte(f))} cm`;
/* os fios de imagem das CAM 1, 4 e 5 só entram depois do teste com duas câmeras */
const IMAGEM = ['D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'XCLKB', 'PCLK', 'VSYNC', 'HREF'], longe145 = f => [f.a, f.b].some(p => /^CAM[145]/.test(p.peca)), duas = (...n) => f => das(...n)(f) && !longe145(f);
/* ---------- passos ---------- */
const FASES = [['Placa', 'Board'], ['Testes', 'Tests'], ['Caixa', 'Case'], ['Módulos opcionais', 'Optional modules']];
const VERSO = [0.12, 1, 0.42], FRENTE = [-0.06, -1, 0.3];
const PASSOS = [
{ f: 0, t: ['Corte e fure a placa', 'Cut and drill the board'], p: ['PLACA'], v: [-0.25, -1, 0.5], l: [
  ['Corte a placa perfurada com <b>69 × 15 furos</b>, cerca de 17,5 × 3,8 cm. Use máscara e óculos.', 'Cut the perfboard to <b>69 × 15 holes</b>, about 17.5 × 3.8 cm. Wear a mask and goggles.'],
  ['Fure 3,5 mm nos dois cantos de baixo, a 3,6 mm do lado e 3,1 mm da borda de baixo.', 'Drill 3.5 mm in both bottom corners, 3.6 mm from the side and 3.1 mm from the bottom edge.'],
  ['Olhando pelo lado das câmeras, as colunas vão de 1 a 69 e as linhas de A a O, de baixo para cima. Escreva 1 e A no canto, dos dois lados: por trás, os números ficam ao contrário.', 'Seen from the camera side, columns go 1 to 69 and rows A to O, bottom to top. Write 1 and A in the corner on both sides: from behind, the numbers run backwards.']] },
{ f: 0, t: ['Barras das câmeras', 'Camera headers'], p: ['CAM1', 'CAM2', 'CAM3', 'CAM4', 'CAM5'], v: FRENTE, l: [
  ['Cinco barras fêmea 2 × 9, nas linhas <b>L e M</b>.', 'Five 2 × 9 female headers, on rows <b>L and M</b>.'],
  ['Colunas 3 a 11, 17 a 25, 31 a 39, 45 a 53 e 59 a 67.', 'Columns 3 to 11, 17 to 25, 31 to 39, 45 to 53 and 59 to 67.'],
  ['Solde por trás. Comece por um pino, veja se está reta e faça o resto.', 'Solder from behind. Do one pin, check it is straight, then do the rest.'],
  ['<b>Confira a sua câmera:</b> com a lente para fora e o conector embaixo, o 3V3 tem de cair no furo da esquerda, na linha M. Se na sua for diferente, não siga esta ordem.', '<b>Check your camera:</b> with the lens facing out and the connector at the bottom, 3V3 must land in the left hole of row M. If yours differs, do not follow this order.']] },
{ f: 0, t: ['3V3 e GND das câmeras', 'Camera 3V3 and GND'], w: das('3V3', 'GND'), v: FRENTE, l: [
  ['Os fios ficam do lado das câmeras. Cada ponta entra no furo colado ao pino, na linha K ou N.', 'Wires stay on the camera side. Each end goes in the hole next to the pin, on row K or N.'],
  ['Solde por trás, juntando a ponta com o pino da câmera.', 'Solder from behind, joining the wire end to the camera pin.'],
  ['Pontas que vão a uma peça que ainda não existe ficam soltas. Elas são soldadas no passo 11.', 'Ends that go to a part that is not there yet stay loose. They are soldered in step 11.']] },
{ f: 0, t: ['Imagem, linha de baixo', 'Image, bottom row'], w: duas('D0', 'D2', 'D4', 'D6'), v: FRENTE, l: [
  ['D0, D2, D4 e D6, nos furos da linha K.', 'D0, D2, D4 and D6, in the row K holes.'], ['Por enquanto, <b>só as CAM 2 e 3</b>. Os fios das outras entram no passo 19, depois do teste com duas câmeras.', 'For now, <b>only CAM 2 and 3</b>. The wires for the others come in step 19, after the two-camera test.'], ['Uma cor para cada sinal ajuda muito.', 'One colour per signal helps a lot.']] },
{ f: 0, t: ['Imagem, linha de cima', 'Image, top row'], w: duas('D1', 'D3', 'D5', 'D7'), v: FRENTE, l: [
  ['D1, D3, D5 e D7, nos furos da linha N.', 'D1, D3, D5 and D7, in the row N holes.'], ['Passe os fios entre as barras, nunca por cima delas: a câmera encaixa ali.', 'Run the wires between the headers, never over them: the camera plugs in there.']] },
{ f: 0, t: ['Relógios da imagem', 'Image clocks'], w: duas('XCLKB', 'PCLK', 'VSYNC', 'HREF'), v: FRENTE, l: [
  ['XCLK, PCLK, VSYNC e HREF.', 'XCLK, PCLK, VSYNC and HREF.'], ['São os sinais mais rápidos. Mantenha curtos, sem sobra.', 'These are the fastest signals. Keep them short, with no slack.']] },
{ f: 0, t: ['SDA, SCL e PWDN', 'SDA, SCL and PWDN'], w: das('SDA', 'SCL', 'PW1', 'PW2', 'PW3', 'PW4', 'PW5'), v: FRENTE, l: [
  ['SDA e SCL passam pelas cinco câmeras.', 'SDA and SCL visit all five cameras.'], ['O PWDN é um fio separado para cada câmera. É ele que liga uma de cada vez.', 'PWDN is a separate wire for each camera. It turns them on one at a time.']] },
{ f: 0, t: ['Encaixes do ESP e do chip', 'ESP and chip sockets'], p: ['ESPSOQ', 'MCPSOQ'], v: VERSO, l: [
  ['Vire a placa. Duas barras fêmea 1 × 22 nas linhas <b>O e E</b>, colunas 16 a 37.', 'Turn the board over. Two 1 × 22 female headers on rows <b>O and E</b>, columns 16 to 37.'],
  ['<b>Meça antes:</b> as duas fileiras de pinos do ESP têm de estar a 25,4 mm uma da outra. Se forem 22,9 mm, não solde: esse ESP não serve aqui.', '<b>Measure first:</b> the two ESP pin rows must be 25.4 mm apart. If they are 22.9 mm, do not solder: that ESP does not fit here.'],
  ['Deixe o ESP encaixado enquanto solda, para ficarem retas. Depois tire.', 'Keep the ESP plugged in while soldering so they stay straight. Then take it out.'],
  ['Soquete de 28 pinos nas linhas J e G, colunas 41 a 54, com a meia-lua para o lado do ESP. O chip ainda não entra.', '28-pin socket on rows J and G, columns 41 to 54, notch towards the ESP. Leave the chip out for now.']] },
{ f: 0, t: ['Peças pequenas', 'Small parts'], p: ['R1', 'R2', 'R3', 'RN1', 'D1', 'C2', 'C3'], v: VERSO, l: [
  ['47 Ω: G17 e G21. 1 kΩ: G24 e G28. 4,7 kΩ: M40 e M44.', '47 Ω: G17 and G21. 1 kΩ: G24 and G28. 4.7 kΩ: M40 and M44.'],
  ['Rede de resistores (A09-472J): F41 a F49, com a <b>bolinha em F49</b>. Ela troca oito resistores soltos.', 'Resistor network (A09-472J): F41 to F49, with the <b>dot at F49</b>. It replaces eight loose resistors.'],
  ['Não achou a rede? Use oito resistores de 4,7 kΩ em pé, de F41 a F48. Junte as oito pontas de cima num fio só e leve a F49.', 'No network? Use eight 4.7 kΩ resistors standing up, from F41 to F48. Join all eight top ends with one wire and take it to F49.'],
  ['Diodo 1N5817: F38 e J38, com a <b>faixa em J38</b>.', '1N5817 diode: F38 and J38, with the <b>stripe at J38</b>.'],
  ['100 nF: H55 e J55. 100 µF: + em F4 e a faixa clara em E4.', '100 nF: H55 and J55. 100 µF: + at F4 and the light stripe at E4.']] },
{ f: 0, t: ['Conectores e capacitor grande', 'Connectors and big capacitor'], p: ['J5V', 'JIMP', 'JTELA', 'JSD', 'JFLA', 'JBOT', 'JENC', 'JDAD', 'C1'], v: VERSO, l: [
  ['Barras macho deitadas na linha O, com os pinos para fora: encoder 2 a 6, botão 14 e 15, flash 39 a 41, cartão 43 a 46, tela 48 a 55.', 'Right-angle male headers on row O, pins facing out: encoder 2 to 6, button 14 and 15, flash 39 to 41, card 43 to 46, screen 48 to 55.'],
  ['Dados da impressora: B26 e C26, com os pinos para o lado da coluna 1.', 'Printer data: B26 and C26, pins facing column 1.'],
  ['Dois bornes de 2 vias na linha D: 40 e 42 para a entrada USB, 44 e 46 para a impressora.', 'Two 2-way screw terminals on row D: 40 and 42 for the USB input, 44 and 46 for the printer.'],
  ['1000 µF deitado: + em C51 e a <b>faixa clara em A51</b>.', '1000 µF lying down: + at C51 and the <b>light stripe at A51</b>.']] },
{ f: 0, t: ['Trilhas', 'Tracks'], w: f => !!f.trilha, pontes: true, v: FRENTE, l: [
  ['Trilha é um fio rígido fino, <b>sem capa</b>, deitado em cima dos furos. Serve fio descascado ou perna cortada de resistor.', 'A track is a thin solid wire with <b>no insulation</b>, laid over the holes. Stripped wire or a cut resistor leg works.'],
  ['Siga o <b>mapa da placa</b> furo por furo. Solde nas pontas, em cada curva e a cada 4 furos.', 'Follow the <b>board map</b> hole by hole. Solder at the ends, at every bend and every 4 holes.'],
  ['Ela só passa por furo vazio e não encosta em nenhuma outra. Empurre os fios com capa para o lado: a trilha fica embaixo.', 'It only goes over empty holes and never touches another track. Push the insulated wires aside: the track goes underneath.'],
  ['Solde também as pontas que ficaram soltas nos passos 3 a 7, cada uma no pino da sua peça.', 'Also solder the ends left loose in steps 3 to 7, each one to the pin of its part.'],
  ['Pinos vizinhos só precisam de um pingo de estanho. Cuidado entre <b>O16 e O17</b>: o estanho não pode encostar em O18, que é o reset do ESP.', 'Neighbouring pins only need a drop of solder. Careful between <b>O16 and O17</b>: the solder must not touch O18, which is the ESP reset.']] },
{ f: 0, t: ['Fios da tela, do encoder e do botão', 'Screen, encoder and button wires'], w: resto('CS', 'DC', 'MOSI', 'SCK', 'MISO', 'SDCS', 'RST', 'CLK', 'DT', 'SW', 'FOTO'), v: FRENTE, l: [
  ['Daqui em diante é tudo jumper: fio <b>com capa</b>, que pode passar por cima das trilhas.', 'From here on it is all jumpers: <b>insulated</b> wire, which can cross over the tracks.'], ['Também ficam do lado das câmeras. A lista diz quanto cortar de cada um.', 'They also go on the camera side. The list says how long to cut each one.']] },
{ f: 0, t: ['Fios finos que faltam', 'Remaining thin wires'], w: resto('3V3', 'GND', '5V', '5VE', 'XCLK', 'SDA', 'SCL', 'RXD', 'TXD', 'TXDE', 'FLASH', 'PW1', 'PW2', 'PW3', 'PW4', 'PW5'), v: FRENTE, l: [
  ['Os últimos jumpers finos. Use o mapa para ver por onde cada um passa.', 'The last thin jumpers. Use the map to see where each one goes.']] },
{ f: 0, t: ['Fios grossos dos 5 V', 'Thick 5 V wires'], w: f => f.grosso, v: [0.35, -1, 0.12], foco: ['J5V', 'JIMP', 'C1', 'D1'], l: [
  ['Fio AWG 22. É por aqui que passa a corrente da impressora.', 'AWG 22 wire. This is where the printer current flows.'], ['O fio é grosso para o furo: solde por cima do pino, com bastante estanho.', 'The wire is thick for the hole: solder it onto the pin, with plenty of solder.']] },
{ f: 0, t: ['Procure curtos', 'Look for shorts'], v: FRENTE, l: [
  ['Sem ESP, sem chip, sem câmeras e sem energia. Multímetro no apito.', 'No ESP, no chip, no cameras and no power. Multimeter on beep.'],
  ['Não pode apitar: 5V com GND, 3V3 com GND e 5V com 3V3.', 'Must not beep: 5V to GND, 3V3 to GND and 5V to 3V3.'],
  ['Confira cada fio da lista, de ponta a ponta, e se ele não apita com o furo ao lado.', 'Check every wire in the list end to end, and that it does not beep with the hole next to it.'],
  ['Peça para alguém que entende de eletrônica olhar antes de ligar. Esta placa ainda não foi montada por ninguém.', 'Ask someone who understands electronics to look before powering up. Nobody has built this board yet.']] },
{ f: 1, t: ['ESP, chip, tela e botões', 'ESP, chip, screen and buttons'], p: ['ESP', 'MCP'], v: VERSO, l: [
  ['Encaixe o ESP com a <b>antena para o lado da coluna 1</b> e o chip com a meia-lua para o ESP.', 'Plug in the ESP with the <b>antenna towards column 1</b>, and the chip with its notch towards the ESP.'],
  ['Na mesa, ligue tela, cartão, encoder e botão com cabos jumper fêmea-fêmea. Siga os nomes escritos em cada módulo.', 'On the table, connect screen, card, encoder and button with female-female jumper cables. Follow the names printed on each module.'],
  ['Os <b>4 furos do cartão</b> vêm sem pinos. Solde neles, por trás, 4 fios finos de 15 cm com ponta fêmea do outro lado. Barra reta não cabe na caixa.', 'The <b>4 card holes</b> come without pins. From behind, solder four thin 15 cm wires with a female end on the other side. A straight header does not fit in the case.'],
  ['Na tela de 2,8", una com um pingo de estanho os dois pontos <b>J1</b>, atrás dela. Sem isso a tensão fica baixa. Depois, nunca ligue 5 V nela.', 'On the 2.8" screen, join the two <b>J1</b> points on its back with a drop of solder. Without it the voltage is too low. After that, never connect 5 V to it.'],
  ['Com a tela de 2,8", mude <b>TELA_GRANDE</b> para 1 em ajustes.h. Com a de 1,8", deixe 0.', 'With the 2.8" screen, set <b>TELA_GRANDE</b> to 1 in ajustes.h. With the 1.8" one, leave it at 0.'],
  ['Ligue só pela porta UART do ESP. O borne de 5 V fica vazio.', 'Power it only from the ESP UART port. Leave the 5 V terminal empty.']], ok: ['A tela acende, o cartão grava e os botões respondem.', 'The screen lights up, the card saves and the buttons respond.'], cod: ['01-esp', '02-tela', '03-cartao', '04-expansor', '05-encoder-e-botao'] },
{ f: 1, t: ['Primeira câmera', 'First camera'], c: ['cam3', 'lente3'], v: FRENTE, l: [
  ['Desligue tudo e encaixe só a CAM 3, no meio.', 'Unplug everything and plug in only CAM 3, in the middle.'], ['Antes, confira de novo se o 3V3 da câmera cai no furo M31.', 'Before that, check again that the camera 3V3 lands in hole M31.']], ok: ['A imagem aparece na tela.', 'The picture shows on the screen.'], cod: ['06-uma-camera'] },
{ f: 1, t: ['Segunda câmera', 'Second camera'], c: ['cam2', 'lente2'], v: FRENTE, l: [
  ['Encaixe a CAM 2 e alterne entre as duas.', 'Plug in CAM 2 and switch between the two.'], ['É o teste mais importante: mostra se uma câmera desligada solta mesmo os fios.', 'This is the most important test: it shows whether a sleeping camera really lets go of the wires.']], ok: ['As duas imagens saem limpas. Se houver riscos, pare aqui.', 'Both pictures are clean. If there are streaks, stop here.'], cod: ['07-duas-cameras'] },
{ f: 1, t: ['Fios das outras câmeras', 'Wires for the other cameras'], w: f => das(...IMAGEM)(f) && longe145(f), tira: 1, v: FRENTE, l: [
  ['Só siga se o teste com duas câmeras passou.', 'Only go on if the two-camera test passed.'],
  ['Desligue tudo e tire as câmeras, o ESP e o chip. Solde os fios de imagem das CAM 1, 4 e 5.', 'Unplug everything and take out the cameras, the ESP and the chip. Solder the image wires for CAM 1, 4 and 5.'],
  ['Passe os fios entre as barras, nunca por cima delas.', 'Run the wires between the headers, never over them.'],
  ['Procure curtos de novo, como no passo 15. Depois ponha tudo de volta.', 'Look for shorts again, as in step 15. Then put everything back.']] },
{ f: 1, t: ['As cinco câmeras', 'All five cameras'], c: ['cam1', 'lente1', 'cam4', 'lente4', 'cam5', 'lente5'], v: FRENTE, l: [
  ['Encaixe as outras três e tire uma sequência.', 'Plug in the other three and take a sequence.'], ['<b>Acerte o foco agora.</b> Aperte o encoder para ampliar e gire cada lente até um texto a 2 metros ficar nítido. Trave com um pingo de cola quente. Com a caixa fechada não dá mais.', '<b>Set the focus now.</b> Press the encoder to zoom in and turn each lens until text 2 metres away is sharp. Lock it with a dot of hot glue. You cannot do it once the case is closed.'], ['Tire o cabo do computador. Ligue a entrada USB-C no primeiro borne: 5 V em D40 e GND em D42. Teste 10 minutos no power bank.', 'Unplug the computer cable. Connect the USB-C input to the first terminal: 5 V at D40 and GND at D42. Test for 10 minutes on the power bank.']], ok: ['Cinco fotos em sequência, sem o ESP reiniciar.', 'Five photos in a row, without the ESP restarting.'], cod: ['08-cinco-cameras', '09-energia'] },
{ f: 2, t: ['Aro e painel das lentes', 'Lens ring and panel'], m: 'frente', c: ['frente', 'visor', 'painel', 'anel_meio', 'm3_visor1', 'm3_visor2'], v: [-0.45, -1, 0.35], l: [
  ['Ainda não imprimiu a caixa? Faça antes o <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/3d/teste-de-encaixe/README.pt.md" target="_blank" rel="noopener">teste de encaixe</a>, uma mesa só.', 'Case not printed yet? Do the <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/3d/teste-de-encaixe/README.md" target="_blank" rel="noopener">fit test</a> first, a single plate.'],
  ['O aro vai na frente e o painel dentro dele. O anel verde entra no furo do meio, com uma gota de cola.', 'The ring goes on the front with the panel inside it. The green ring goes in the middle hole, with a drop of glue.'], ['Dois M3 × 8 mm, por dentro, puxam os dois.', 'Two M3 × 8 mm screws, from inside, pull both in.']] },
{ f: 2, t: ['Porca e ímãs da frente', 'Front nut and magnets'], m: 'frente', c: ['porca_14', 'ima_c', 'ima_d'], v: [0.3, 1, 0.55], l: [
  ['Porca de tripé no piso, com um ímã de cada lado dela.', 'Tripod nut in the floor, with one magnet on each side.'], ['Cole com super cola. Confira antes o lado de cada ímã: um com o norte para fora, o outro com o sul.', 'Use super glue. Check each magnet first: one with north facing out, the other with south.']] },
{ f: 2, t: ['Placa na frente', 'Board into the front'], m: 'frente', placa: 1, c: ['m3_placa[0]', 'm3_placa[1]'], v: [0.3, 1, 0.55], l: [
  ['As cinco lentes entram nos furos do aro. Confira por fora se estão no centro.', 'The five lenses go through the ring holes. Check from outside that they are centred.'], ['Empurre cada câmera até o fim e aponte as cinco para o mesmo objeto longe. Depois, um pingo de cola quente de cada lado da barra.', 'Push each camera all the way in and aim all five at the same distant object. Then put a dot of hot glue on each side of the header.'], ['Dois M3 × 8 mm nos cantos de baixo. No meio, a placa só apoia.', 'Two M3 × 8 mm screws in the bottom corners. In the middle the board just rests.']] },
{ f: 2, t: ['Conectores e ímãs da traseira', 'Back connectors and magnets'], m: 'tras', c: ['traseira', 'ima_a', 'ima_b', 'moldura_flash', 'moldura_impressora', 'soquete_flash', 'soquete_impressora'], v: [-0.2, -1, 0.45], l: [
  ['Dois ímãs no teto, também com um norte e um sul para fora.', 'Two magnets in the roof, also with one north and one south facing out.'], ['O encaixe de 3 do flash fica com a boca para cima, e o de 6 da impressora com a boca para baixo. O do flash é a ponta do próprio cabo jumper.', 'The 3-hole flash socket faces up and the 6-hole printer one faces down. The flash one is the end of the jumper cable itself.'], ['No da impressora, solde os fios antes de colar: 12 cm, com ponta fêmea nos dois finos.', 'On the printer one, solder the wires before gluing: 12 cm, with female ends on the two thin ones.']] },
{ f: 2, t: ['Botão de foto', 'Photo button'], m: 'tras', c: ['moldura_botao', 'botao', 'pino_chave', 'chave'], v: [-0.5, -1, 0.5], foco: ['botao', 'chave'], l: [
  ['Antes, solde 2 fios com ponta fêmea em duas pernas opostas da chave, na diagonal.', 'First, solder 2 wires with female ends to two opposite legs of the switch, diagonally.'], ['Moldura por fora, botão por dentro e a chave deslizando por baixo até passar o ressalto.', 'Frame from outside, button from inside, and the switch slides under it until it passes the bump.'], ['Aperte algumas vezes: tem de dar clique.', 'Press it a few times: it must click.']] },
{ f: 2, t: ['Tela na traseira', 'Screen into the back'], m: 'tras', c: ['tela', 'vidro_tela', 'presilha_tela_a', 'presilha_tela_b', 'm3_tela_a', 'm3_tela_b', 'moldura_cartao'], v: [-0.25, -1, 0.45], l: [
  ['A borda de baixo entra primeiro, sob os dois ganchos. A boca do cartão fica para cima.', 'The bottom edge goes in first, under the two hooks. The card slot faces up.'], ['Duas presilhas em cima, com M3 × 8 mm.', 'Two clips at the top, with M3 × 8 mm screws.'],
  ['Se o vidro encostar antes da placa, ponha 0,2 a 0,3 mm de fita nos quatro apoios.', 'If the glass touches before the board does, put 0.2 to 0.3 mm of tape on the four posts.']] },
{ f: 2, t: ['Encoder e entrada USB-C', 'Encoder and USB-C input'], m: 'tras', c: ['encoder', 'eixo', 'presilha_dial_a', 'presilha_dial_b', 'm3_dial_a', 'm3_dial_b', 'usb_c', 'moldura_usb'], v: [0.35, -1, 0.45], foco: ['encoder', 'usb_c', 'presilha_dial_a', 'presilha_dial_b'], l: [
  ['O eixo sai pelo furo redondo. Duas presilhas seguram o encoder.', 'The shaft comes out through the round hole. Two clips hold the encoder.'], ['A entrada USB-C vai na prateleira, com cola quente. A moldura centra por fora.', 'The USB-C input sits on the shelf, with hot glue. The frame centres it from outside.']] },
{ f: 2, t: ['Encaixe os cabos', 'Plug in the cables'], m: 'dentro', placa: 1, cabos: 1, v: [0.1, 1, 1.15], l: [
  ['Tela (8 fios), cartão (4), encoder (5), botão (2) e flash (3): na placa, é só encaixar.', 'Screen (8 wires), card (4), encoder (5), button (2) and flash (3): on the board, they just plug in.'], ['Confira o nome de cada fio nas duas pontas. A ordem da placa é: tela VCC, GND, CS, RESET, DC, SDI, SCK e LED, da coluna 48 à 55.', 'Check the name of each wire at both ends. The board order is: screen VCC, GND, CS, RESET, DC, SDI, SCK and LED, columns 48 to 55.'], ['USB-C no primeiro borne e força da impressora no segundo, com fio grosso. RX e TX da impressora em C26 e B26.', 'USB-C to the first terminal and printer power to the second, with thick wire. Printer RX and TX to C26 and B26.']] },
{ f: 2, t: ['Feche a câmera', 'Close the camera'], m: 'tudo', placa: 1, cabos: 1, c: ['m3_fecho[0]', 'm3_fecho[1]'], volta: ['traseira', 'vidro_tela', 'moldura_cartao', 'moldura_usb', 'moldura_flash', 'moldura_impressora', 'moldura_botao'], v: [0.55, 1, 0.4], l: [
  ['Incline a traseira, encaixe os dois ganchos de cima e baixe até fechar. Nenhum fio pode ficar preso.', 'Tilt the back, hook the two top hooks and lower it until it closes. No wire may be pinched.'], ['Dois M3 × 30 mm de cabeça chata, embaixo.', 'Two flat-head M3 × 30 mm screws at the bottom.']] },
{ f: 2, t: ['Dial e cartão', 'Dial and card'], m: 'tudo', placa: 1, cabos: 1, c: ['dial', 'cartao_sd'], v: [0.55, 1, 0.4], l: [
  ['Alinhe o lado chato do eixo e empurre o dial até dar clique.', 'Line up the flat side of the shaft and push the dial until it clicks.'], ['O cartão desce pela fenda da moldura.', 'The card slides down through the slot in the frame.']], ok: ['A câmera está pronta, mesmo sem flash e impressora.', 'The camera is ready, even without the flash and printer.'], cod: ['12-camera-completa'] },
{ f: 3, t: ['Flash', 'Flash'], m: 'tudo', placa: 1, cabos: 1, g: 'flash', v: [0.55, 1, 0.5], l: [
  ['Monte o módulo primeiro: <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/docs/montagem.md#flash-opcional">passos do flash</a>.', 'Build the module first: <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/docs/assembly.md#flash-optional">flash steps</a>.'],
  ['Encaixe por cima. Os ímãs seguram e os 3 pinos ligam sozinhos.', 'Drop it on top. The magnets hold it and the 3 pins connect by themselves.'], ['Para trocar o cartão, tire o flash primeiro.', 'To change the card, take the flash off first.']], ok: ['Acende meio segundo e apaga sozinho.', 'It lights for half a second and turns off by itself.'], cod: ['11-flash'] },
{ f: 3, t: ['Impressora', 'Printer'], m: 'tudo', placa: 1, cabos: 1, g: 'impressora', v: [0.5, -1, 0.25], l: [
  ['Monte o módulo primeiro: <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/docs/montagem.md#módulo-da-impressora-opcional">passos da impressora</a>.', 'Build the module first: <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/docs/assembly.md#printer-module-optional">printer steps</a>.'],
  ['Meça antes: 5 V nos furos 1 e 2 do conector e o TX da impressora perto de 3,3 V. Polaridade trocada queima a impressora.', 'Measure first: 5 V on holes 1 and 2 of the connector, and the printer TX near 3.3 V. Reversed polarity burns the printer.'], ['Com a câmera desligada, encoste o módulo por baixo e empurre até dar clique.', 'With the camera off, bring the module up from below and push until it clicks.']], ok: ['A foto sai impressa sem o ESP reiniciar.', 'The photo prints without the ESP restarting.'], cod: ['10-impressora'] }
];
PASSOS.forEach(s => { s.fios = s.w ? Q.fios.filter(s.w).sort((a, b) => Q.redes.indexOf(a.rede) - Q.redes.indexOf(b.rede) || Math.min(a.a.c, a.b.c) - Math.min(b.a.c, b.b.c)) : []; s.pt = s.pontes ? Q.pontes : []; });
const passoDo = new Map(); PASSOS.forEach((s, i) => { for (const f of [...s.fios, ...s.pt]) passoDo.set(f, i); });
const chave = Q.chave;

window.guia3d = async function (palco, painel, op) {
  const v = window.ver3d(palco, { enquadra: () => olha(false) }); await v.abre(13);
  const { cam, mov, raiz, pede, tela, r } = v.mundo(), P3 = window.dsiPlaca(T), corpos = v.corpos(), por = Object.fromEntries(corpos.map(c => [c.id, c]));
  raiz.add(P3.raiz); r.setPixelRatio(Math.min(devicePixelRatio, 2)); tela.setAttribute('aria-label', L(['Montagem em 3D. Arraste para girar.', '3D assembly. Drag to rotate.']));
  for (const id of ['placa', 'conectores', 'esp32', 'soquetes_esp', 'soquetes_esp_2', 'mcp23017', 'capacitor', 'soquete_cam1', 'soquete_cam2', 'soquete_cam3', 'soquete_cam4', 'soquete_cam5']) por[id].velha = true;
  let n = 0, foco = null, dir = null, anima = 0, dados = true;
  const feito = op.feito;
  const caixa = l => { const b = new T.Box3(); l.forEach(o => b.expandByObject(o)); return b; };
  function olha(suave = true) {
    const s = PASSOS[n], alvo = foco ? [foco] : s.foco ? s.foco.map(k => P3.partes[k] || por[k]?.g).filter(Boolean) : [...corpos.filter(c => c.g.visible).map(c => c.g), ...(P3.raiz.visible ? [P3.partes.PLACA, P3.partes.ESPSOQ, P3.partes.J5V].filter(g => g.visible) : [])];
    const b = caixa(alvo); if (b.isEmpty()) return; if (foco || s.foco) b.expandByScalar(foco ? 14 : 8); const meio = b.getCenter(new T.Vector3()), d = new T.Vector3(...(dir || s.v)).normalize(), c = cam.clone();
    c.position.copy(meio).add(d); c.lookAt(meio); c.updateMatrixWorld(); const inv = c.matrixWorld.clone().invert(), ty = Math.tan(cam.fov * Math.PI / 360), tx = ty * cam.aspect; let longe = 0;
    for (let i = 0; i < 8; i++) { const q = new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(inv); longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z); }
    const fim = meio.clone().addScaledVector(d, 1 + longe * 1.08); mov.minDistance = 25; mov.maxDistance = 1600;
    const p0 = cam.position.clone().sub(mov.target), t0 = mov.target.clone(), r0 = p0.length(), p1 = fim.clone().sub(meio), r1 = p1.length(), vez = ++anima, ini = performance.now();
    const passo = t => { if (vez !== anima) return; let k = suave && !calmo ? Math.min(1, (t - ini) / 750) : 1; k = 1 - (1 - k) ** 3; const h = p0.clone().setLength(1).lerp(p1.clone().setLength(1), k); if (h.length() < 0.15) h.x += 0.5; h.setLength(r0 + (r1 - r0) * k); mov.target.lerpVectors(t0, meio, k); cam.position.copy(mov.target).add(h); mov.update(); pede(); if (k < 1) requestAnimationFrame(passo); };
    passo(performance.now());
  }
  /* ---------- o que aparece em cada passo ---------- */
  const TRAS = new Set(PASSOS.filter(s => s.m === 'tras').flatMap(s => s.c)), vidro = (c, a) => { for (const o of c.g.children) { const m = o.material; if (o.isMesh) { m.transparent = a < 1; m.opacity = a; m.depthWrite = a === 1; m.needsUpdate = true; } else m.opacity = a < 1 ? 0.3 : 0.24; } };
  let voo = 0;
  function voa(l) { const vez = ++voo, ini = performance.now(); for (const [g, d] of l) g.position.copy(d); if (calmo) { l.forEach(([g]) => g.position.set(0, 0, 0)); return; }
    const q = t => { const k = Math.min(1, Math.max(0, (t - ini - 150) / 700)), e = (1 - k) ** 3; if (vez !== voo) { l.forEach(([g]) => g.position.set(0, 0, 0)); return; } l.forEach(([g, d]) => g.position.copy(d).multiplyScalar(e)); pede(); if (k < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }
  function pinta() {
    const s = PASSOS[n], ate = PASSOS.slice(0, n + 1), modo = s.m || 'placa', nova = new Set([...(s.p || []), ...(s.c || []), ...(s.volta || [])]), temPlaca = modo === 'placa' || !!s.placa, voam = [];
    voo++; P3.raiz.visible = temPlaca; for (const g of Object.values(P3.partes)) g.position.set(0, 0, 0);
    const pl = new Set(ate.flatMap(q => q.p || [])), cs = new Set(ate.flatMap(q => q.c || []));
    for (const [id, g] of Object.entries(P3.partes)) { const cabo = id.startsWith('CABO_'); g.visible = cabo ? !!s.cabos : pl.has(id) && !(s.tira && /^(ESP|MCP)$/.test(id)); if (nova.has(id)) voam.push([g, new T.Vector3(0, /^CAM/.test(id) ? -45 : id === 'PLACA' ? 0 : 45, 0)]); if (cabo && s.cabos && modo === 'dentro') voam.push([g, new T.Vector3(0, 0, 40)]); }
    for (const c of corpos) {
      const id = c.id, daCam = /^(cam|lente)\d$/.test(id), tras = TRAS.has(id) || id === 'dial'; c.g.position.set(0, 0, 0);
      let on = !c.velha && (c.gr === 'camera' ? cs.has(id) : ate.some(q => q.g === c.gr));
      if (daCam) on &&= temPlaca && !s.tira; else if (modo === 'placa') on = false; else if (modo === 'frente') on &&= !tras; else if (modo === 'tras') on &&= tras; else if (modo === 'dentro') on &&= !['traseira', 'vidro_tela', 'moldura_cartao', 'moldura_usb', 'moldura_flash', 'moldura_impressora', 'moldura_botao'].includes(id);
      c.g.visible = on; vidro(c, modo === 'dentro' && /^tela|^presilha/.test(id) ? 0.22 : 1);
      if (on && (nova.has(id) || c.gr === s.g)) voam.push([c.g, c.gr === 'flash' ? new T.Vector3(0, 0, 45) : c.gr === 'impressora' ? new T.Vector3(0, 0, -55) : s.volta && !/^m3/.test(id) ? new T.Vector3(0, 70, 0) : /^m3_fecho/.test(id) ? new T.Vector3(0, 0, -50) : id === 'cartao_sd' ? new T.Vector3(0, 0, 45) : daCam || /^(visor|painel|anel)/.test(id) ? new T.Vector3(0, -45, 0) : id === 'frente' || id === 'traseira' ? new T.Vector3() : /^(vidro|tela|encoder|eixo|usb_c)/.test(id) ? new T.Vector3(0, -45, 0) : /^dial$/.test(id) ? new T.Vector3(0, 45, 0) : modo === 'tras' ? new T.Vector3(0, -60, 0) : new T.Vector3(0, 60, 0)]);
    }
    if (s.placa && s.m === 'frente' && s.c.includes('m3_placa[0]')) { voam.push([P3.raiz, new T.Vector3(0, 70, 0)]); for (const c of corpos) if (/^(cam|lente)\d$/.test(c.id)) voam.push([c.g, new T.Vector3(0, 70, 0)]); } else P3.raiz.position.set(0, 0, 0);
    P3.guias.visible = modo === 'placa' && dados; cores(); if (voam.length) voa(voam); pede();
  }
  let vivo = null;
  function cores() {
    const s = PASSOS[n], temFio = s.fios.length > 0; let k = 0;
    for (const o of [...P3.fios, ...P3.pontes]) { const f = o.userData.fio, i = passoDo.get(f), on = i <= n, ex = vivo === f, a = vivo ? (ex ? 1 : 0.13) : temFio && i < n ? 0.22 : 1; o.visible = on; o.userData.pontas?.forEach(q => { q.visible = on; }); if (o.material.emissive && o.geometry.type === 'TubeGeometry') { o.material.opacity = a; o.material.depthWrite = a === 1; o.material.emissive.set(ex ? P3.COR[f.rede] : 0); o.material.emissiveIntensity = 0.5; o.scale.set(1, 1, 1); } if (on && i === n) k++; }
    mapa(); pede();
  }
  /* ---------- mapa plano da placa, visto pelo lado das câmeras ---------- */
  const U = 16, mx = c => 26 + (c - 1) * U, mz = r => 22 + (14 - r) * U, nomeFuro = ([c, r]) => furo(c, r);
  const FUNDO = (() => {
    let s = `<rect x="${mx(1) - 11}" y="${mz(14) - 11}" width="${68 * U + 22}" height="${14 * U + 22}" rx="6" fill="#17613f"/>`;
    for (const [n, c0, c1, r0, r1] of [['ESP32', 16, 37, 4, 14], [L(['Chip', 'Chip']), 41, 54, 6, 9]]) s += `<rect x="${mx(c0) - 8}" y="${mz(r1) - 8}" width="${(c1 - c0) * U + 16}" height="${(r1 - r0) * U + 16}" rx="5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-dasharray="5 4"/><text x="${mx((c0 + c1) / 2)}" y="${mz(r0) + (n === 'ESP32' ? -18 : -20)}" text-anchor="middle" font-size="12" fill="#fff" fill-opacity=".6">${n} (${L(['atrás', 'behind'])})</text>`;
    const tem = new Map(Q.pads.map(p => [p.c + ',' + p.r, p])); for (let c = 1; c <= Q.COLS; c++) for (let r = 0; r < Q.LINS; r++) s += `<circle cx="${mx(c)}" cy="${mz(r)}" r="${tem.has(c + ',' + r) ? 4 : 2.6}" fill="${tem.has(c + ',' + r) ? '#c9d3d6' : '#0a2f1f'}"/>`;
    for (let i = 0; i < 5; i++) s += `<rect x="${mx(3 + 14 * i) - 8}" y="${mz(12) - 8}" width="${8 * U + 16}" height="${U + 16}" rx="4" fill="#15181b"/><text x="${mx(7 + 14 * i)}" y="${mz(11.5) + 5}" text-anchor="middle" font-size="14" fill="#fff">CAM ${i + 1}</text>`;
    for (const c of [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 69]) s += `<text x="${mx(c)}" y="${mz(0) + 27}" text-anchor="middle" font-size="12" fill="currentColor">${c}</text>`;
    for (let r = 0; r < Q.LINS; r++) for (const x of [7, mx(Q.COLS) + 19]) s += `<text x="${x}" y="${mz(r) + 4}" text-anchor="middle" font-size="11" fill="currentColor">${'ABCDEFGHIJKLMNO'[r]}</text>`;
    return s;
  })();
  function mapa() {
    const s = PASSOS[n], el = op.mapa, todos = [...s.fios, ...s.pt]; if (!el) return; el.hidden = !todos.length; if (el.hidden) return;
    const risco = (f, i) => {
      const ex = vivo === f, pts = f.caminho || [], d = pts.map(([c, r], k) => `${k ? 'L' : 'M'}${mx(c)} ${mz(r)}`).join(''), ps = `<circle cx="${mx(f.a.c)}" cy="${mz(f.a.r)}" r="5"/><circle cx="${mx(f.b.c)}" cy="${mz(f.b.r)}" r="5"/>`, chata = f.trilha, w = (chata ? 7 : f.grosso ? 6 : 3) + (ex ? 2 : 0);
      return `<g data-v="${i}" opacity="${!vivo || ex ? 1 : 0.16}" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="${d}" stroke="transparent" stroke-width="14"/><path d="${d}" stroke="${chata ? '#08251a' : '#fff'}" stroke-width="${w + 2.4}"/><path d="${d}" stroke="${cor(f)}" stroke-width="${w}"/>${chata ? f.trilha.map(([c, r]) => `<circle cx="${mx(c)}" cy="${mz(r)}" r="2" fill="#08251a"/>`).join('') : ''}<g fill="${cor(f)}" stroke="#fff" stroke-width="1.6">${ps}</g></g>`;
    };
    const etiq = f => [f.a, f.b].map((q, k) => { const o = k ? f.a : f.b, lado = q.c === o.c ? 0 : q.c < o.c ? -1 : 1, x = Math.min(mx(69) - 12, Math.max(mx(1) + 12, mx(q.c) + lado * 24)), y = lado ? mz(q.r) : mz(q.r) + (q.r < o.r ? 20 : -20); return `<g><rect x="${x - 17}" y="${y - 10}" width="34" height="20" rx="6" fill="#fff" stroke="#173540"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" fill="#173540">${furo(q.c, q.r)}</text></g>`; }).join('');
    const ordem = todos.map((f, i) => [f, i]).sort((a, b) => (a[0] === vivo) - (b[0] === vivo) || !!b[0].trilha - !!a[0].trilha);
    let t = L(['<b>Mapa da placa, pelo lado das câmeras.</b> Linha grossa com pontinhos: trilha sem capa. Linha com borda branca: jumper. Toque em uma para ver só ela.', '<b>Board map, from the camera side.</b> Thick line with dots: bare track. Line with a white edge: jumper. Tap one to see only that one.']);
    if (vivo) t = `<b>${rede(vivo.rede)}: ${tipo(vivo)}.</b> ` + (vivo.trilha ? L(['Passe por ', 'Go through ']) + vivo.caminho.map(nomeFuro).join(' → ') + '.' : s.pt.includes(vivo) ? L(['Um pingo de estanho entre ', 'A drop of solder between ']) + `${furo(vivo.a.c, vivo.a.r)} ${L(['e', 'and'])} ${furo(vivo.b.c, vivo.b.r)}.` : L(['Solde só nas pontas, ', 'Solder only the ends, ']) + `${furo(vivo.a.c, vivo.a.r)} ${L(['e', 'and'])} ${furo(vivo.b.c, vivo.b.r)}.` + L([' No meio ele só passa, sem solda.', ' In between it just passes, with no solder.']));
    const rola = el.querySelector('div')?.scrollLeft || 0;
    el.innerHTML = `<p aria-live="polite">${t}</p><div tabindex="0" role="group" aria-label="${L(['Mapa da placa', 'Board map'])}"><svg viewBox="0 0 ${mx(69) + 28} ${mz(0) + 32}" role="img" aria-label="${L(['Mapa da placa com as ligações deste passo', 'Board map with the connections of this step'])}">${FUNDO}${ordem.map(([f, i]) => risco(f, i)).join('')}${vivo ? etiq(vivo) : ''}</svg></div>`;
    const cx = el.querySelector('div'); cx.scrollLeft = vivo ? mx((vivo.a.c + vivo.b.c) / 2) / (mx(69) + 28) * cx.scrollWidth - cx.clientWidth / 2 : rola;
  }
  op.mapa?.addEventListener('click', e => { const g = e.target.closest('[data-v]'); if (g) painel.querySelector(`button[data-v="${g.dataset.v}"]`)?.click(); else if (vivo && e.target.closest('svg')) { vivo = null; foco = dir = null; cores(); olha(); painel.querySelectorAll('[data-v]').forEach(q => q.setAttribute('aria-pressed', 'false')); } });
  function cresce() { if (calmo) return; const s = PASSOS[n], l = P3.fios.filter(o => passoDo.get(o.userData.fio) === n), ini = performance.now(), meu = n, q = t => { const k = n === meu ? Math.min(1, (t - ini) / 1100) : 1; l.forEach((o, i) => { const e = Math.min(1, Math.max(0, k * 1.6 - i / l.length * 0.6)); o.geometry.setDrawRange(0, e >= 1 ? Infinity : Math.floor(o.geometry.index.count * e / 3) * 3); }); pede(); if (k < 1) requestAnimationFrame(q); }; if (s.fios.length) requestAnimationFrame(q); }
  /* ---------- painel ---------- */
  const cor = f => '#' + P3.COR[f.rede].toString(16).padStart(6, '0');
  const linha = (f, i, solda) => `<li class="${feito.has(chave(f)) ? 'ok' : ''}"><input type="checkbox" data-f="${i}" aria-label="${rede(f.rede)} ${furo(f.a.c, f.a.r)} ${furo(f.b.c, f.b.r)}" ${feito.has(chave(f)) ? 'checked' : ''}><button data-v="${i}" aria-pressed="${vivo === f}"><i style="background:${cor(f)}"></i><b>${furo(f.a.c, f.a.r)} ${solda ? '+' : '→'} ${furo(f.b.c, f.b.r)}</b><em>${tipo(f)}</em><span>${pino(f.a)}, ${pino(f.b)}</span></button></li>`;
  function escreve() {
    const s = PASSOS[n], todos = [...s.fios, ...s.pt], grupos = [...new Set(s.fios.map(f => f.rede))], ok = todos.filter(f => feito.has(chave(f))).length;
    painel.innerHTML = `<label class="qual"><span class="note">${L(['Passo', 'Step'])} ${n + 1} ${L(['de', 'of'])} ${PASSOS.length}</span><select>${FASES.map((f, j) => `<optgroup label="${L(f)}">${PASSOS.map((q, i) => q.f === j ? `<option value="${i}" ${i === n ? 'selected' : ''}>${i + 1}. ${L(q.t)}</option>` : '').join('')}</optgroup>`).join('')}</select></label><div class="corpo"><h3>${L(s.t)}</h3><ol>${s.l.map(q => `<li>${L(q)}</li>`).join('')}</ol>`
      + (todos.length ? `<p class="note">${ok} ${L(['de', 'of'])} ${todos.length} ${L(['ligações feitas. Toque em uma para ver.', 'connections done. Tap one to see it.'])}</p>` + grupos.map(g => `<h4><i style="background:${cor({ rede: g })}"></i>${rede(g)}</h4><ul class="fl">${todos.map((f, i) => f.rede === g && i < s.fios.length ? linha(f, i) : '').join('')}</ul>`).join('') + (s.pt.length ? `<h4>${L(['Só um pingo de estanho', 'Just a drop of solder'])}</h4><ul class="fl">${s.pt.map((f, i) => linha(f, i + s.fios.length, true)).join('')}</ul>` : '') : '')
      + (s.ok ? `<h4>${L(['Antes de seguir', 'Before moving on'])}</h4><p>${L(s.ok)}</p>` : '') + (s.cod ? `<h4>${L(['Código', 'Code'])}</h4><p>${s.cod.map(c => `<a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/codigo/${c}/${c}.ino">${c}</a>`).join(', ')}. <a href="https://github.com/Evon09/DsCam-Wigglegrams-/blob/main/codigo/README${en ? '' : '.pt'}.md">${L(['Como gravar', 'How to upload'])}</a></p>` : '')
      + `</div><div class="bar"><button data-a="-1" ${n ? '' : 'disabled'}>${L(['Anterior', 'Back'])}</button><button class="go" data-a="1" ${n < PASSOS.length - 1 ? '' : 'disabled'}>${L(['Próximo', 'Next'])}</button></div>`;
  }
  function vai(i, fio) { n = Math.max(0, Math.min(PASSOS.length - 1, i)); vivo = fio || null; foco = null; dir = null; op.guarda(n); pinta(); escreve(); painel.querySelector('.corpo').scrollTop = 0; if (fio) mira(fio); else { olha(); cresce(); } op.aoIr?.(n); }
  function mira(f) { vivo = vivo === f && !foco ? null : f; const o = P3.fios.find(q => q.userData.fio === f) || P3.pontes.find(q => q.userData.fio === f); if (vivo) { foco = o; dir = [-0.05, -1, 0.22]; } else foco = dir = null; cores(); olha(); }
  painel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a) { const eu = b.dataset.a; vai(n + +eu); painel.querySelector(`[data-a="${eu}"]:not(:disabled)`)?.focus({ preventScroll: true }); return; } const s = PASSOS[n], f = [...s.fios, ...s.pt][b.dataset.v]; if (!f) return; const solta = vivo === f; vivo = null; foco = null; if (solta) { dir = null; cores(); olha(); } else mira(f); painel.querySelectorAll('[data-v]').forEach(q => q.setAttribute('aria-pressed', !solta && q === b)); });
  painel.addEventListener('change', e => { const s = PASSOS[n]; if (e.target.tagName === 'SELECT') { vai(+e.target.value); painel.querySelector('select').focus({ preventScroll: true }); return; } const f = [...s.fios, ...s.pt][e.target.dataset.f]; if (!f) return; op.marca(chave(f), e.target.checked); e.target.closest('li').classList.toggle('ok', e.target.checked); const t = [...s.fios, ...s.pt], p = painel.querySelector('.corpo > .note'); p.textContent = p.textContent.replace(/^\d+/, t.filter(q => feito.has(chave(q))).length); });
  /* ---------- tocar numa peça mostra o nome ---------- */
  const raio = new T.Raycaster(); let ini = null; tela.addEventListener('pointerdown', e => { ini = [e.clientX, e.clientY]; anima++; });
  tela.addEventListener('pointerup', e => {
    if (!ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 5) return; const b = tela.getBoundingClientRect(); raio.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const lista = []; const junta = (o, d) => { if (!o.visible) return; if (o.isMesh) { o.userData.dono = d; lista.push(o); } o.children.forEach(q => junta(q, d)); };
    if (P3.raiz.visible) { for (const [id, g] of Object.entries(P3.partes)) junta(g, { nome: P3.nomes[id] }); for (const o of [...P3.fios, ...P3.pontes]) junta(o, { fio: o.userData.fio }); } for (const c of corpos) if (c.g.visible) junta(c.g, { nome: c.nome });
    const a = raio.intersectObjects(lista, false)[0], d = a?.object.userData.dono; let t = '';
    if (d?.fio) t = `${rede(d.fio.rede)}: ${pino(d.fio.a)} (${furo(d.fio.a.c, d.fio.a.r)}) → ${pino(d.fio.b)} (${furo(d.fio.b.c, d.fio.b.r)})`;
    else if (d) { t = window.tr(d.nome); if (P3.raiz.visible && a.point.y > 24 && a.point.y < 27) { const c = Math.round(a.point.x / Q.P + 35), l = Math.round((a.point.z - 7.64) / Q.P), p = Q.pads.find(q => q.c === c && q.r === l); if (c > 0 && c <= Q.COLS && l >= 0 && l < Q.LINS) t += ` · ${furo(c, l)}` + (p ? ` · ${pino(p)}` : ''); } }
    op.nome(t);
  });
  return { vai, passos: PASSOS, fios: PASSOS.flatMap(s => [...s.fios, ...s.pt]), passoDo, chave, pino, rede, cor, furo, tipo, lado(d) { dir = d; foco = null; olha(); }, numeros(b) { dados = b; pinta(); }, qual: () => n, solta() { vivo = null; foco = null; dir = null; cores(); olha(); }, nomePasso: i => L(PASSOS[i].t), P3, v, olha };
};
})();
