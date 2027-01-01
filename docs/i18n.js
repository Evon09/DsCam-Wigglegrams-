/* Languages of the dsiCam site. English by default, Portuguese when the browser is in Portuguese.
   PARES holds [Portuguese, English]. Pages written in either language are translated when they load
   and whenever a script changes them. tr('texto') does the same for text drawn on a canvas. */
(() => {
const PARES = [
/* bar and names */
['Páginas da dsiCam', 'dsiCam pages'], ['Modelo 3D', '3D model'], ['Circuito', 'Circuit'], ['Tela', 'Screen'], ['Versões', 'Versions'],
['Caixa quadrada', 'Square box'], ['Com as peças reais', 'Fitted to the real parts'], ['Com cabo jumper', 'Jumper cable'], ['Com a impressora TTL', 'TTL printer'], ['Jardim zen', 'Zen garden'], ['Nuvem', 'Cloud'], ['Seixo com flash', 'Pebble with flash'], ['Conectores com moldura', 'Framed ports'], ['Botão com moldura', 'Framed button'], ['Encaixe com clique', 'Click dock'], ['Anel verde', 'Green ring'], ['Menos parafusos', 'Fewer screws'],

/* home (index.html is written in English) */
['dsiCam, câmera caseira de 5 lentes', 'dsiCam, a homemade 5-lens camera'],
['Uma câmera caseira de 5 lentes, com jeito de portátil dos anos 2000. Ela tira cinco fotos quase ao mesmo tempo e junta tudo num GIF que balança.', 'A homemade 5-lens camera that looks like an early-2000s handheld. It takes five photos almost at once and turns them into a wobbling GIF.'],
['Ver em 3D ou VR', 'See it in 3D or VR'], ['Testar a tela', 'Try the screen'],
['Monte a placa e a câmera passo a passo, em 3D, com cada fio e furo.', 'Build the board and the camera step by step in 3D, every wire and hole.'],
['Gire o dial e aperte o botão, como na câmera de verdade.', 'Turn the dial and press the button, just like on the real camera.'],
['Todos os desenhos, do primeiro ao atual, também em 3D.', 'Every design, from the first to the current one, also in 3D.'],
['Teaser da dsiCam', 'dsiCam teaser'], ['Veja em 48 segundos', 'See it in 48 seconds'],
['Por que ela tem cinco lentes, como a foto balança, e o que fazem o flash, a impressora e as skins.', 'Why it has five lenses, how the photo wobbles, and what the flash, the printer and the skins do.'],
['Tudo no vídeo é em 3D. A câmera de verdade ainda não foi montada.', 'Everything in the video is 3D. The real camera has not been built yet.'], ['Gire você também', 'Spin it yourself'],
['O que é um wigglegram?', 'What is a wigglegram?'],
['Algumas fotos do mesmo momento, tiradas de ângulos um pouco diferentes e repetidas em sequência. O que está perto se mexe mais do que o que está longe, e você vê profundidade sem precisar de óculos.', 'A few photos of the same moment, taken from slightly different angles and played in a loop. Near things move more than far ones, so you see depth without any glasses.'],
['Cinco fotos, como a dsiCam', 'Five photos, like the dsiCam'], ['Rolling Bridge, Londres', 'Rolling Bridge, London'], ['domínio público, recortada', 'public domain, cropped'],
['Foto que balança de três macacos esculpidos', 'Wiggling photo of three carved monkeys'], ['Foto que balança da Rolling Bridge, em Londres', 'Wiggling photo of the Rolling Bridge in London'], ['Foto que balança de Theodore Roosevelt e John Muir em Yosemite', 'Wiggling photo of Theodore Roosevelt and John Muir in Yosemite'],
['Estes foram feitos por outras pessoas, para mostrar a ideia. A dsiCam ainda não tirou o primeiro dela.', 'These were made by other people, to show the idea. The dsiCam has not taken its first one yet.'],
['Para montar a sua', 'Build your own'], ['Peças e ligações', 'Parts and wiring'], ['O que comprar, os pinos e os cuidados.', 'What to buy, the pins and what to watch out for.'],
['Passo a passo', 'Step by step'], ['Da primeira solda até a caixa fechada.', 'From the first solder joint to the closed case.'],
['Códigos de teste', 'Test sketches'], ['Um para cada etapa, do ESP32 sozinho até a câmera completa.', 'One for each step, from the bare ESP32 to the complete camera.'],
['Código deste passo', 'Code for this step'], ['Como gravar', 'How to upload'],
['Arquivos para imprimir', 'Print files'], ['Mesas prontas para a Ender 3 e peças soltas.', 'Ready-made plates for the Ender 3 and single parts.'],
['Projeto em andamento.', 'Work in progress.'], ['Nada foi impresso nem montado ainda, e os códigos de teste não rodaram numa placa de verdade.', 'Nothing has been printed or built yet, and the test sketches have not run on a real board.'],
['Esquema das ligações da câmera', 'Wiring diagram of the camera'], ['Menus da câmera numa tela pequena', 'Camera menus on a small screen'], ['Versão antiga da câmera, com contorno de nuvem', 'Older version of the camera, with a cloud outline'],

/* skins page */
['Escolha o tema', 'Pick a theme'], ['Cada', 'Every'], ['tem o seu, com papel de parede, ícones e abertura próprios. Na câmera, a troca fica em Ajustes.', 'has its own, with its own wallpaper, icons and start-up screen. On the camera, you change it in Settings.'], ['Tela desta skin', 'This skin\'s screen'], ['Girar o dial', 'Turn the dial'], ['Apertar o botão', 'Press the button'], ['Abrir a tela grande', 'Open the full-size screen'],
['dsiCam: escolha a sua skin', 'dsiCam: pick your skin'],
['Baixar esta skin', 'Download this skin'],
['Como imprimir e montar esta skin', 'How to print and build this skin'],
['Filamentos', 'Filament'],
['Cada peça sai numa cor só. Pode trocar qualquer cor.', 'Every part prints in a single colour. Swap any colour you like.'],
['Todas usam a mesma eletrônica e a tela de 2,8 polegadas. Ninguém imprimiu nenhuma ainda.', 'They all share the same electronics and the 2.8-inch screen. Nobody has printed one yet.'],
['Formato próprio', 'Own shape'],
['Corpo clássico', 'Classic body'],
['Tipo de corpo', 'Body type'],
['Soquete 1x22', '1x22 socket'],
['Tela TFT 2,8 ILI9341', '2.8" ILI9341 TFT screen'],
['Escolha a sua skin', 'Pick your skin'],
['São 26 visuais para a mesma câmera, de uma baleia a uma catedral. Escolha um, baixe os arquivos de impressão e monte.', 'There are 26 looks for the same camera, from a whale to a cathedral. Choose one, download the print files and build it.'],
['Ver todas as skins em 3D', 'See every skin in 3D'],
['As 26 skins lado a lado', 'The 26 skins side by side'],
['Baleia', 'Whale'],
['Uma baleia com cinco escotilhas. O flash é o esguicho e a impressora é a onda onde ela nada.', 'A whale with five portholes. The flash is its spout and the printer is the wave it swims in.'],
['Livre', 'Free choice'],
['Pedras em Equilíbrio', 'Balanced Stones'],
['Três pedras equilibradas, como num jardim japonês. A de baixo imprime e a de cima ilumina.', 'Three balanced stones, as in a Japanese garden. The bottom one prints and the top one lights up.'],
['Bolha', 'Bubble'],
['Uma bolha de vidro no céu, pousada numa colina de grama. O flash é uma bolhinha que se soltou.', 'A glass bubble in the sky, resting on a grassy hill. The flash is a small bubble drifting away.'],
['Nave', 'Starship'],
['Painel de nave com duas empunhaduras. A impressora entra no vão entre elas e o dial fica no polegar.', 'A starship console with two grips. The printer slides in between them and the dial sits under your thumb.'],
['Pôr do Sol', 'Sunset'],
['O sol se pondo. A impressora é o chão de linhas e o flash é uma janelinha de computador antigo.', 'The setting sun. The printer is the grid floor and the flash is a little window from an old computer.'],
['Um bloco torto, com cabo de um lado só. A impressora completa o canto que falta.', 'A lopsided slab with a grip on one side. The printer fills in the missing corner.'],
['Canteiro', 'Flower Bed'],
['Cinco flores em fila num canteiro. O vaso imprime e o girassol mais alto é o flash.', 'Five flowers in a row. The pot prints and the tallest sunflower is the flash.'],
['Disco Voador', 'Flying Saucer'],
['Disco voador dos anos 50. A cúpula é o flash e o facho de luz é a impressora.', 'A 1950s flying saucer. The dome is the flash and the light beam is the printer.'],
['Catedral', 'Cathedral'],
['Uma catedral larga, com torres. A rosácea é o flash e a cripta é a impressora.', 'A wide cathedral with towers. The rose window is the flash and the crypt is the printer.'],
['Gótico', 'Gothic'],
['Dominó', 'Domino'],
['Dois blocos iguais, um em cima do outro, e um ponto laranja. Só três cores.', 'Two matching blocks, one on top of the other, and one orange dot. Only three colours.'],
['Carrossel', 'Carousel'],
['Um carrossel com toldo, estrelas e uma lente diferente da outra. O flash é a ponta do telhado.', 'A carousel with an awning, stars and mismatched lenses. The flash is the top of the roof.'],
['Maximalismo', 'Maximalism'],
['Borboleta', 'Butterfly'],
['A câmera são as asas de cima e a impressora são as de baixo. Juntas formam uma borboleta com flash de coração.', 'The camera is the upper wings and the printer the lower ones. Together they make a butterfly with a heart flash.'],
['Caixa de som com alça. As lentes são os alto-falantes e o flash prende na frente, por ímã.', 'A boombox with a handle. The lenses are the speakers and the flash snaps onto the front with magnets.'],
['Fases da Lua', 'Moon Phases'],
['Um céu de noite. Cada lente é uma fase da lua, e o flash é a lua nascendo.', 'A night sky. Every lens is a phase of the moon, and the flash is the moon rising.'],
['Jardim de Areia', 'Sand Garden'],
['Areia riscada a ancinho, verde-sálvia e um bambu nas costas.', 'Raked sand, sage green and a bamboo stem on the back.'],
['Céu Azul', 'Blue Sky'],
['Colinas verdes na frente, água nas costas e uma nuvem de flash.', 'Green hills on the front, water on the back and a cloud for a flash.'],
['Painel 05', 'Panel 05'],
['Cantos retos de nave, linhas de painel e um 05 grande nas costas.', 'Straight starship corners, panel lines and a big 05 on the back.'],
['Chão quadriculado, colunas, palmeira e o sol listrado no flash.', 'Grid floor, columns, a palm tree and a striped sun for a flash.'],
['Código de Barras', 'Barcode'],
['Preto e amarelo, com faixas de aviso, trilhas de circuito e um código de barras.', 'Black and yellow, with warning stripes, circuit traces and a barcode.'],
['Horta Solar', 'Solar Garden'],
['Barro e folhas na frente, e um painel solar de enfeite nas costas.', 'Clay and leaves on the front, and a decorative solar panel on the back.'],
['Barbatana', 'Tailfin'],
['Barbatanas de carro dos anos 50, estrelas e um átomo nas costas.', 'Tailfins from a 1950s car, stars and an atom on the back.'],
['Vitral', 'Stained Glass'],
['Duas torres, vitrais coloridos embaixo das lentes e uma rosácea nas costas.', 'Two towers, stained glass under the lenses and a rose window on the back.'],
['Essencial', 'Essential'],
['Nenhum enfeite. Só cinza-claro e três toques de laranja.', 'No ornaments. Just light grey and three touches of orange.'],
['Tudo Junto', 'All at Once'],
['Xadrez, flores, ondas, listras e zigue-zague, tudo de uma vez.', 'Checks, flowers, waves, stripes and zigzags, all at once.'],
['Estrelinhas', 'Little Stars'],
['Prata e azul-claro, com estrelas de quatro pontas e um planeta nas costas.', 'Silver and light blue, with four-pointed stars and a planet on the back.'],
['Tinta Fresca', 'Wet Paint'],
['Tinta escorrendo das lentes, flash espetado, raio e setas.', 'Paint dripping from the lenses, a spiky flash, a lightning bolt and arrows.'],
['A atual: tela de 2,8 polegadas no lugar da de 1,8, e uma placa bem menor.', 'The current one: a 2.8-inch screen instead of the 1.8-inch one, and a much smaller board.'],
['Costas da câmera', 'Camera back'],
['Frente da impressora', 'Printer front'],
['Costas da impressora', 'Printer back'],
['Frente do flash', 'Flash front'],
['Costas do flash', 'Flash back'],
['Corpo do flash', 'Flash body'],
['Janela do flash', 'Flash window'],
['Pinos macho, 6', 'Male pins, 6'],
['Pinos macho, 3', 'Male pins, 3'],
['Conector fêmea de 6 pinos', '6-pin female header'],
['Conector fêmea de 3 pinos', '3-pin female header'],
['Enfeite 1', 'Ornament 1'],
['Enfeite 2', 'Ornament 2'],
['Enfeite 3', 'Ornament 3'],
['Enfeite 4', 'Ornament 4'],
['Aro 1 das lentes', 'Lens ring 1'],
['Aro 2 das lentes', 'Lens ring 2'],
['Aro 3 das lentes', 'Lens ring 3'],
['Aro 4 das lentes', 'Lens ring 4'],
['Aro 5 das lentes', 'Lens ring 5'],

/* 3D model page */
['dsiCam em 3D', 'dsiCam in 3D'], ['Versão', 'Version'], ['No óculos VR', 'In a VR headset'], ['Entrar em VR', 'Enter VR'], ['Pôr na minha sala', 'Place in my room'],
['Abra esta página no navegador do óculos para pegar a câmera com a mão, em tamanho real.', 'Open this page in your headset’s browser to hold the camera in your hand, at real size.'],
['A câmera aparece em tamanho real. Pegue com uma mão e puxe com as duas para separar as peças.', 'The camera appears at real size. Grab it with one hand, or pull with both to take it apart.'],
['Não consegui abrir o modo VR. Veja se o óculos está ligado e tente de novo.', 'VR could not start. Check that the headset is on and try again.'],
['Ver de', 'View from'], ['Frente', 'Front'], ['Costas', 'Back'], ['Cima', 'Top'], ['Baixo', 'Bottom'], ['Mostrar', 'Show'], ['Impressora', 'Printer'], ['Por dentro', 'Inside'],
['Separar as peças', 'Pull the parts apart'], ['Arraste para girar, use a roda ou dois dedos para chegar perto.', 'Drag to rotate, use the wheel or two fingers to zoom.'],
['Arquivos para imprimir desta versão', 'Print files for this version'], ['Clique numa peça para ver o nome', 'Click a part to see its name'], ['Esconder', 'Hide'], ['Mostrar tudo', 'Show all'],
/* VR panel */
['Tamanho real', 'Real size'], ['Pegue uma peça, ou o vazio para mover tudo', 'Grab a part, or empty space to move it all'], ['Pegue a câmera com uma mão', 'Grab the camera with one hand'], ['Puxar com as duas mãos:', 'Pulling with both hands:'],
['Separar peças', 'Pull apart'], ['Mudar tamanho', 'Resize'], ['Juntar tudo', 'Reassemble'], ['Trazer aqui', 'Bring here'], ['Medidas', 'Dimensions'], ['Sair', 'Exit'],
/* part names in the models */
['Aro das lentes', 'Lens ring'], ['Anel verde da lente do meio', 'Green ring for the middle lens'], ['Botão de foto', 'Shutter button'], ['Capacitor 1000 uF', '1000 uF capacitor'], ['Cartão SD', 'SD card'], ['Chave do botão de foto', 'Shutter switch'], ['Conector J3 do flash', 'Flash connector J3'], ['Conector JST-XH', 'JST-XH connector'], ['Dial do encoder', 'Encoder dial'], ['Eixo do encoder', 'Encoder shaft'], ['Encoder KY-040', 'KY-040 encoder'], ['Entrada USB-C 5 V', 'USB-C 5 V input'], ['Frente da câmera', 'Camera front'], ['Impressora térmica CSN-A2', 'CSN-A2 thermal printer'], ['Impressora térmica de painel', 'Panel thermal printer'], ['LED de 3 W em plaquinha', '3 W LED board'], ['Lente do OV7670', 'OV7670 lens'], ['MCP23017 com soquete', 'MCP23017 in its socket'], ['Moldura da impressora', 'Printer bezel'], ['Moldura do USB-C', 'USB-C trim'], ['Moldura do botão de foto', 'Shutter button trim'], ['Moldura do cartão SD', 'SD card trim'], ['Moldura do flash', 'Flash trim'], ['Módulo OV7670', 'OV7670 module'], ['Módulo da impressora', 'Printer module'], ['Módulo de flash', 'Flash module'], ['Painel das lentes', 'Lens panel'], ['Parafuso 1/4 de tripé', '1/4 tripod screw'], ['Parafuso M3', 'M3 screw'], ['Parafuso M3 cabeça chata', 'M3 countersunk screw'], ['Pino da chave tátil', 'Switch pin'], ['Pinos do J1, para cabo jumper', 'J1 pins, for jumper cable'], ['Pinos do flash', 'Flash pins'], ['Placa perfurada', 'Perfboard'], ['Plaquinha MAX3232', 'MAX3232 board'], ['Porca 1/4', '1/4 nut'], ['Porta do papel', 'Paper door'], ['Presilha', 'Clip'], ['Roda de aperto', 'Thumbwheel'], ['Trava da impressora', 'Printer latch'], ['Pé do conector', 'Connector foot'], ['Pinos da impressora', 'Printer pins'], ['Conector J1 da impressora', 'Printer connector J1'], ['Moldura do encaixe', 'Dock trim'], ['Soquete fêmea 1x22', '1x22 female header'], ['Soquete fêmea 2x9', '2x9 female header'], ['Tampa do flash', 'Flash cover'], ['Tampa do módulo da impressora', 'Printer module cover'], ['Tela TFT 1,8 ST7735', '1.8 ST7735 TFT screen'], ['Traseira da câmera', 'Camera back'], ['Vidro da tela', 'Screen glass'], ['Visor das lentes', 'Lens window'], ['Ímã', 'Magnet'],

/* versions page */
['dsiCam: todas as versões', 'dsiCam: every version'], ['Cada pasta tem os arquivos de impressão, o circuito, o texto do projeto e o modelo 3D daquela época. A primeira ideia, bem mais cara, está em', 'Each folder has the print files, circuit, notes and 3D model of its time. The older notes are in Portuguese. The very first idea, far more expensive, is in'],
['Girar em 3D', 'Spin in 3D'], ['Circuito e peças', 'Circuit and parts'],
['A primeira de 5 lentes, desenhada antes de conhecer a tela e as câmeras de verdade.', 'The first with 5 lenses, drawn before having the real screen and cameras.'],
['Não imprima esta: a janela da tela e o buraco do cartão não batem com a tela usada no projeto.', 'Don’t print this one: the screen window and card slot don’t match the screen used in the project.'],
['Mesma caixa, ajustada para a tela, as OV7670 e uma impressora RS232, com a plaquinha MAX3232.', 'Same box, adjusted to the screen, the OV7670s and an RS232 printer with a MAX3232 board.'],
['A ligação com a impressora passou a usar cabo jumper macho e fêmea.', 'The printer connection switched to male-female jumper cables.'],
['Impressora QR701 TTL, já sem a plaquinha MAX3232.', 'QR701 TTL printer, no longer needing the MAX3232 board.'],
['Branca e azul-água, com os círculos em relevo. É daqui que vem a tela no estilo DSi.', 'White and aqua, with raised circles. The DSi-style screen started here.'],
['Contorno ondulado e costas azuis transparentes.', 'Wavy outline and a see-through blue back.'],
['Lisa e arredondada, com flash opcional em cima e encaixes mais orgânicos.', 'Smooth and rounded, with an optional flash on top and more organic joints.'],
['O mesmo seixo, com molduras brancas no cartão, no USB-C e no flash, e bocas ovais para os cabos da impressora.', 'The same pebble, with white trims on the card slot, USB-C and flash, and oval openings for the printer cables.'],
['O botão de foto ganhou um anel branco que acompanha a curva do teto.', 'The shutter button got a white ring that follows the curve of the top.'], ['De 28 parafusos para 15. Ganchos e pinos seguram o resto.', 'From 28 screws down to 15. Hooks and pegs hold the rest.'], ['Um anel verde marca a lente do meio, como na abertura da tela.', 'A green ring marks the middle lens, like in the screen’s opening animation.'], ['A impressora prende com um clique, já com os fios, e uma chavinha verde solta.', 'The printer docks with a click, wires included, and a green key releases it.'],
...['Caixa quadrada|Square box', 'Com as peças reais|Fitted to the real parts', 'Com cabo jumper|Jumper cable', 'Com a impressora TTL|TTL printer', 'Jardim zen|Zen garden', 'Nuvem|Cloud', 'Seixo com flash|Pebble with flash', 'Conectores com moldura|Framed ports', 'Botão com moldura|Framed button', 'Encaixe com clique|Click dock', 'Anel verde|Green ring', 'Menos parafusos|Fewer screws', 'Tela maior|Bigger screen'].map(s => { const [a, b] = s.split('|'); return [a + ': frente e costas', b + ': front and back']; }),

/* camera screen */
['5 lentes', '5 lenses'], ['Foto', 'Photo'], ['Sobreposição', 'Overlay'], ['Álbum', 'Album'], ['Imprimir', 'Print'], ['Ajustes', 'Settings'], ['Lento', 'Slow'], ['Rápido', 'Fast'], ['Lavado', 'Faded'], ['P e B', 'Mono'],
['Abrir', 'Open'], ['Câmera', 'Camera'], ['Guardar', 'Save'], ['Apagar', 'Delete'], ['Nenhuma foto ainda', 'No photos yet'], ['Ver', 'View'], ['Voltar', 'Back'], ['Encaixe a impressora', 'Attach the printer'], ['Tentar', 'Try again'], ['Aguarde', 'Wait'], ['Pronto!', 'Done!'],
['Tema', 'Theme'], ['Jardim', 'Garden'], ['Velocidade do GIF', 'GIF speed'], ['Grade na tela', 'Grid'], ['Sim', 'Yes'], ['Não', 'No'], ['Cor da foto', 'Photo color'], ['Ligado', 'On'], ['Desligado', 'Off'], ['Trocar', 'Change'], ['Guardada!', 'Saved!'], ['Apagada', 'Deleted'],

/* screen simulator page */
['Tela da dsiCam', 'The dsiCam screen'],
['Gire o dial para escolher e aperte o botão de foto para abrir ou tirar a foto. Apertar o meio do dial volta. No teclado: setas, Enter e Esc.', 'Turn the dial to choose and press the photo button to open or take the photo. Pressing the middle of the dial goes back. On the keyboard: arrows, Enter and Esc.'],
['Dial: arraste para girar, clique para voltar', 'Dial: drag to turn, click to go back'], ['Tela da câmera', 'Camera screen'], ['Girar para trás', 'Turn back'], ['Girar para a frente', 'Turn forward'], ['Tema Jardim', 'Garden theme'], ['Tema Vapor', 'Vapor theme'],
['Frente da câmera, com o flash em cima e a impressora embaixo', 'Front of the camera, with the flash on top and the printer below'], ['A frente acompanha', 'The front follows along'],
['No Wigglegram, as lentes disparam uma por vez, da 1 à 5, e o flash fica aceso até a última. Ao imprimir, o papel sai do módulo.', 'In Wigglegram mode the lenses fire one at a time, from 1 to 5, and the flash stays on until the last one. When you print, paper comes out of the module.'],
['Flash encaixado', 'Flash attached'], ['Impressora encaixada', 'Printer attached'], ['Os dois são opcionais. Sem a impressora, a tela pede para encaixar. O flash também desliga em Ajustes.', 'Both are optional. Without the printer, the screen asks you to attach it. The flash can also be turned off in Settings.'],
['Todas as telas', 'Every screen'], ['Clique em uma para abrir na câmera lá em cima. As fotos são desenhos de exemplo.', 'Click one to open it on the camera above. The photos are sample drawings.'],
['Tela em tamanho aproximado', 'Screen at approximate size'], ['Tamanho de verdade', 'Actual size'],
['A área acesa da tela de 2,8 polegadas mede 58 × 43 mm, mais ou menos como aqui ao lado. As letras são grandes para ler de longe, e cada tela mostra poucas coisas.', 'The lit area of the 2.8-inch screen is 58 × 43 mm, roughly as shown here. The letters are big so you can read them from a distance, and each screen shows only a few things.'],
['Tudo foi desenhado ponto a ponto, só com formas simples e as cores que a tela mostra. O programa final do ESP32 ainda precisa ser escrito.', 'Everything was drawn pixel by pixel, using only simple shapes and the colors the screen can show. The final ESP32 firmware still has to be written.'],
['Ligando', 'Starting'], ['As cinco lentes viram cinco anéis.', 'The five lenses become five rings.'], ['O dial passa os ícones. O botão abre.', 'The dial moves through the icons. The button opens.'], ['O dial troca o modo. O botão tira a foto.', 'The dial changes the mode. The button takes the photo.'], ['A foto anterior aparece por cima, para alinhar.', 'The previous photo shows on top, to line things up.'], ['Tirando', 'Shooting'], ['Uma lente por vez, da 1 à 5.', 'One lens at a time, from 1 to 5.'], ['Foto pronta', 'Photo ready'], ['O GIF já toca. Guarde, imprima ou apague.', 'The GIF is already playing. Save, print or delete.'], ['A etiqueta de anéis marca os GIFs.', 'The ring tag marks the GIFs.'], ['Foto aberta', 'Open photo'], ['O botão manda para a impressora.', 'The button sends it to the printer.'], ['Imprimindo', 'Printing'], ['A foto sai em preto e branco, com pontinhos.', 'The photo comes out in dotted black and white.'], ['Sem impressora', 'No printer'], ['Aparece quando o módulo não está preso.', 'Shows up when the module is not attached.'], ['Tema, GIF, grade, cor da foto e flash.', 'Theme, GIF, grid, photo color and flash.'],
['ligando', 'starting'], ['câmera', 'camera'], ['tirando a foto', 'taking the photo'], ['foto pronta', 'photo ready'], ['álbum', 'album'], ['foto aberta', 'open photo'], ['encaixe a impressora', 'attach the printer'], ['imprimindo', 'printing'], ['ajustes', 'settings'],

/* circuit page */
['Câmera de 5 lentes', '5-lens camera'],
['Placas em escala, com os pinos na posição real. Clique em um fio, pino ou peça. Na bancada, gire o encoder para escolher e aperte o botão de foto para abrir ou fotografar. Apertar o encoder volta.', 'Boards drawn to scale, with the pins where they really are. Click a wire, pin or part. On the bench, turn the encoder to choose and press the shutter button to open or shoot. Pressing the encoder goes back.'],
['Seções', 'Sections'], ['Bancada', 'Bench'], ['Lista de peças', 'Parts list'], ['Fio por fio', 'Wire by wire'], ['Esquema elétrico', 'Schematic'], ['Antes de ligar', 'Before power-up'], ['Mostrar ligações', 'Show connections'], ['Bancada com as placas e os fios', 'Bench with the boards and wires'], ['Afastar', 'Zoom out'], ['Aproximar', 'Zoom in'], ['Ver tudo', 'Fit'], ['Girar encoder', 'Turn encoder'], ['Apertar encoder', 'Press encoder'],
['Marque o que já tem e troque os preços pelos que encontrar. Eles são de dezembro de 2026, por peça e sem envio. Com envio, taxas e pacotes mínimos, a câmera sai por uns 110 €, sem flash, impressora, cartão, power bank e filamento.', 'Tick what you already have and replace the prices with the ones you find. They are from December 2026, per part and without shipping. With shipping, import fees and minimum packs, the camera comes to about €110, without flash, printer, card, power bank and filament.'],
['a câmera completa', 'for the complete camera'], ['ainda falta comprar para a câmera', 'still to buy for the camera'],
['Marque cada ligação depois de soldar e testar com o multímetro.', 'Tick each connection after soldering it and testing it with a multimeter.'], ['Procurar por pino, sinal ou peça', 'Search by pin, signal or part'], ['Exemplo: GPIO40, PWDN, encoder', 'Example: GPIO40, PWDN, encoder'],
['Feito', 'Done'], ['Sinal', 'Signal'], ['De', 'From'], ['Para', 'To'], ['Nenhum fio com esse nome.', 'No wire with that name.'],
['O mesmo circuito em forma de esquema. Aqui os pinos seguem a função, não a posição na placa.', 'The same circuit as a schematic. Here the pins follow their function, not their place on the board.'], ['Esquema elétrico da câmera', 'Schematic of the camera'],
/* schematic */
['Ligações da câmera', 'Camera wiring'], ['posição lógica, não física', 'logical, not physical, position'], ['5 × OV7670 (18 pinos)', '5 × OV7670 (18 pins)'], ['estes 14 fios vão às cinco', 'these 14 wires go to all five'], ['PWDN → um fio por câmera (U1)', 'PWDN → one wire per camera (U1)'], ['4k7 para 3V3', '4k7 to 3V3'], ['em SDA e SCL', 'on SDA and SCL'], ['mesmo fio SDA (GPIO40)', 'same SDA wire (GPIO40)'], ['mesmo fio SCL (GPIO39)', 'same SCL wire (GPIO39)'], ['21 a 25', '21 to 25'], ['PWDN da CAM1 a CAM5', 'PWDN, CAM1 to CAM5'], ['RST da tela', 'Screen RST'], ['botão de FOTO', 'SHUTTER button'], ['apertar do encoder', 'encoder press'], ['4k7 para 3V3 em cada PWDN', '4k7 to 3V3 on each PWDN'], ['FOTO', 'SHUTTER'], ['Sua tela TFT 1,8 pol + cartão', '1.8 in TFT screen + card'], ['SCK e SD_SCK', 'SCK and SD_SCK'], ['SDA e SD_MOSI', 'SDA and SD_MOSI'], ['A0 (é o DC)', 'A0 (this is DC)'], ['VCC e LED em 3V3 · GND', 'VCC and LED on 3V3 · GND'], ['Encoder rotativo (KY-040)', 'Rotary encoder (KY-040)'], ['+ → 3V3 (não 5 V) · GND', '+ → 3V3 (not 5 V) · GND'], ['J1 · impressora, dados', 'J1 · printer, data'], ['J1: um conector só, de 6 pinos.', 'J1: a single 6-pin connector.'], ['RS232 não serve: queima o ESP.', 'Not RS232: it kills the ESP.'], ['Entrada USB 5 V', 'USB 5 V input'], ['5 V, fio grosso', '5 V, thick wire'], ['J1 · impressora, força', 'J1 · printer, power'], ['sinal do flash', 'flash signal'], ['J3 · flash (opcional)', 'J3 · flash (optional)'], ['1 S (sinal)', '1 S (signal)'], ['5 V da entrada', '5 V from input'],
/* before power-up */
['Compre a impressora na versão TTL', 'Buy the TTL version of the printer'], ['A QR701 existe em TTL e em RS232, e as duas são iguais por fora. O sinal da RS232 pode chegar a uns 12 V e queima o ESP. Mesmo com a TTL, meça o TXD antes de ligar: tem de dar perto de 3,3 V. Se der 5 V ou negativo, não ligue.', 'The QR701 comes in TTL and RS232 versions that look identical. The RS232 signal can reach about 12 V and will kill the ESP. Even with the TTL one, measure TXD before connecting: it should read close to 3.3 V. If it reads 5 V or negative, don’t connect it.'],
['Confira a serigrafia da OV7670', 'Check the labels on your OV7670'], ['A ordem dos 18 pinos segue a versão mais comum do módulo, mas existem variantes, e vista pelo outro lado a ordem fica espelhada. Vale o que estiver escrito na sua placa.', 'The order of the 18 pins follows the most common version of the module, but there are variants, and the order is mirrored when seen from the other side. What is printed on your board wins.'],
['Há dois SDA diferentes', 'There are two different SDAs'], ['O pino SDA da sua tela é o dado do SPI e vai no GPIO11. O SDA das câmeras e do MCP23017 fica no GPIO40. Trocar os dois não queima nada, mas nada aparece.', 'The SDA pin on the screen is SPI data and goes to GPIO11. The SDA of the cameras and the MCP23017 is on GPIO40. Swapping them breaks nothing, but nothing will show up.'],
['Tela em 3,3 V primeiro', 'Screen on 3.3 V first'], ['Em 3,3 V não há risco de queimar. Se a imagem ficar escura, veja se o módulo aceita 5 V no VCC antes de mudar.', 'At 3.3 V there is no risk of burning it. If the image is dim, check that the module accepts 5 V on VCC before changing.'],
['Encoder em 3,3 V', 'Encoder on 3.3 V'], ['O KY-040 tem resistores ligados ao pino +. Com 5 V nele, os pinos do ESP receberiam 5 V.', 'The KY-040 has resistors tied to its + pin. With 5 V there, the ESP pins would get 5 V.'],
['Força da impressora', 'Printer power'], ['Sai direto da entrada USB, com fio grosso, e nunca do pino 5V do ESP. No J1, os 5 V e o GND usam dois pinos cada, para aguentar a corrente. Polaridade trocada queima a impressora.', 'It comes straight from the USB input, through thick wire, never from the ESP’s 5V pin. On J1, 5 V and GND use two pins each to handle the current. Reversed polarity destroys the printer.'],
['Fios de imagem curtos', 'Short image wires'], ['Monte o ESP atrás da CAM 3, no meio. Nenhum fio de câmera deve passar muito de 10 cm.', 'Mount the ESP behind CAM 3, in the middle. No camera wire should be much longer than 10 cm.'],
['Flash: só durante a foto', 'Flash: only during the photo'], ['O LED de 3 W esquenta. No programa, apague depois da foto e nunca passe de 5 segundos, porque o plástico amolece. Também não acenda enquanto imprime: os dois juntos podem derrubar o power bank.', 'The 3 W LED gets hot. In the firmware, turn it off after the photo and never exceed 5 seconds, because the plastic softens. Don’t light it while printing either: both together can trip the power bank.'],
['Ainda não foi testado', 'Not tested yet'], ['O circuito não foi montado. O ponto incerto é se VSYNC e HREF também se soltam quando a câmera desliga. O passo 5 da montagem existe para descobrir isso.', 'The circuit has not been built. The open question is whether VSYNC and HREF are also released when a camera powers down. Step 5 of the build exists to find out.'],
['Tempo entre as fotos', 'Time between photos'], ['As cinco devem levar de 0,7 a 1,5 segundo. É uma estimativa: quem posa precisa ficar parado.', 'All five should take 0.7 to 1.5 seconds. That is an estimate: whoever poses has to hold still.'],
['Na caixa fica mais apertado', 'Tighter inside the case'], ['Aqui está tudo aberto, para enxergar os fios. Na caixa 3D a placa é cortada em 18,2 × 6,2 cm, com as câmeras de um lado e o ESP do outro.', 'Here everything is spread out so you can see the wires. In the 3D case the board is cut to 18.2 × 6.2 cm, with the cameras on one side and the ESP on the other.'],
/* signals */
['Relógio que o ESP manda para a câmera. Comece em 10 MHz.', 'Clock the ESP sends to the camera. Start at 10 MHz.'], ['Marca a hora certa de ler cada byte da imagem.', 'Marks the right moment to read each byte of the image.'], ['Avisa que começou um quadro novo. Na placa pode estar como VS.', 'Signals that a new frame has started. It may be labeled VS on the board.'], ['Avisa que a linha da imagem é válida. Na placa pode estar como HS.', 'Signals that the image line is valid. It may be labeled HS on the board.'],
['Dados de configuração. As câmeras e o MCP23017 dividem este fio, com um resistor de 4,7 kΩ para 3V3. Não é o pino SDA da tela.', 'Configuration data. The cameras and the MCP23017 share this wire, with a 4.7 kΩ resistor to 3V3. It is not the screen’s SDA pin.'], ['Relógio da configuração. As câmeras e o MCP23017 dividem este fio, com um resistor de 4,7 kΩ para 3V3.', 'Configuration clock. The cameras and the MCP23017 share this wire, with a 4.7 kΩ resistor to 3V3.'],
['Alimentação de 3,3 V, vinda do regulador do ESP. O RESET das câmeras também fica aqui.', '3.3 V supply from the ESP’s regulator. The cameras’ RESET is tied here too.'], ['Vem da entrada USB. Vai com fio grosso para a impressora e passa pelo diodo antes do ESP. Também alimenta o flash.', 'Comes from the USB input. It goes to the printer through thick wire and through the diode before the ESP. It also powers the flash.'],
['Acende o flash. Só fica em nível alto durante a foto. O resistor de 4,7 kΩ para GND deixa o flash apagado quando a câmera liga.', 'Turns the flash on. It is high only during the photo. The 4.7 kΩ resistor to GND keeps the flash off while the camera starts.'], ['Terra. Todas as placas precisam estar no mesmo GND.', 'Ground. Every board must share the same GND.'], ['Escolhe a tela no barramento SPI.', 'Selects the screen on the SPI bus.'], ['Diz à tela se chega comando ou imagem. Na sua tela o pino se chama A0.', 'Tells the screen whether a command or an image is coming. On this screen the pin is called A0.'],
['Dados para a tela e para o cartão, no mesmo fio. Na sua tela o pino se chama SDA, mas não é o SDA das câmeras.', 'Data for the screen and the card, on the same wire. On this screen the pin is called SDA, but it is not the cameras’ SDA.'], ['Relógio da tela e do cartão, no mesmo fio.', 'Clock for the screen and the card, on the same wire.'], ['Leitura do cartão. É um dos 4 furos soltos no lado do cartão.', 'Card reading. It is one of the 4 loose holes on the card side.'], ['Escolhe o cartão no barramento SPI.', 'Selects the card on the SPI bus.'], ['Reinício da tela, feito pelo MCP23017.', 'Screen reset, driven by the MCP23017.'],
['Giro do encoder, primeiro contato.', 'Encoder rotation, first contact.'], ['Giro do encoder, segundo contato. Mostra o sentido.', 'Encoder rotation, second contact. Tells the direction.'], ['Apertar o encoder: confirma. Segurar: volta.', 'Pressing the encoder confirms. Holding goes back.'], ['Botão de foto. Apertado, liga o pino ao GND.', 'Shutter button. When pressed, it connects the pin to GND.'], ['O ESP envia a foto por aqui, direto para a impressora TTL.', 'The ESP sends the photo through here, straight to the TTL printer.'], ['Resposta da impressora TTL. Passa por 1 kΩ antes do ESP. Meça antes de ligar: tem de dar perto de 3,3 V.', 'Reply from the TTL printer. It goes through 1 kΩ before the ESP. Measure before connecting: it should read close to 3.3 V.'],
['Um dos 8 fios da imagem. É comum às cinco câmeras: só a que está ligada usa o fio.', 'One of the 8 image wires. It is shared by all five cameras: only the one that is on uses it.'],
['CS do cartão', 'Card CS'], ['SDA da tela (MOSI)', 'Screen SDA (MOSI)'], ['Dados para a impressora (3,3 V)', 'Data to the printer (3.3 V)'], ['Resposta da impressora (3,3 V)', 'Reply from the printer (3.3 V)'], ['Sinal do flash', 'Flash signal'], ['CS da tela', 'Screen CS'], ['A0 da tela (DC)', 'Screen A0 (DC)'],
['Câmeras', 'Cameras'], ['Liga e desliga', 'On and off'], ['Tela e cartão', 'Screen and card'], ['Encoder e botão', 'Encoder and button'], ['Energia', 'Power'], ['Tudo', 'All'], ['Montagem passo a passo', 'Step-by-step build'],
/* labels on the bench */
['Placa perfurada 10 × 22 cm', '10 × 22 cm perfboard'], ['Sua tela TFT de 1,8" com cartão', '1.8" TFT screen with card slot'], ['Flash (opcional)', 'Flash (optional)'], ['4,7 k', '4.7 k'], ['J1, encaixe da impressora', 'J1, printer dock'], ['Impressora térmica', 'Thermal printer'], ['(meia escala)', '(half scale)'], ['Power bank (reduzido)', 'Power bank (scaled down)'],
['Tela (cartão)', 'Screen (card)'], ['perna 1', 'leg 1'], ['perna 2', 'leg 2'], ['Conector J3', 'Connector J3'], ['Conector J1', 'Connector J1'], ['Módulo de LED', 'LED module'], ['Entrada USB', 'USB input'], ['GND da força', 'power GND'], ['As cinco câmeras', 'All five cameras'],
/* steps */
['Teste o ESP sozinho', 'Test the ESP on its own'], ['Ligue o ESP32-S3 no computador, na porta UART.', 'Plug the ESP32-S3 into the computer, using the UART port.'], ['Grave o código deste passo.', 'Upload the code for this step.'], ['No monitor serial, confirme 8 MB de PSRAM.', 'In the serial monitor, confirm 8 MB of PSRAM.'], ['Só avance se o ESP gravar e mostrar a PSRAM.', 'Only move on if the ESP flashes and reports the PSRAM.'],
['Ligue VCC e LED em 3V3 e o GND.', 'Connect VCC and LED to 3V3, and GND.'], ['Ligue SCK, SDA, CS e A0. O SDA da tela vai no GPIO11, não no fio SDA das câmeras.', 'Connect SCK, SDA, CS and A0. The screen’s SDA goes to GPIO11, not to the cameras’ SDA wire.'], ['No lado do cartão, puxe SCK e MOSI dos mesmos fios da tela. Depois ligue SD_MISO e SD_CS.', 'On the card side, take SCK and MOSI from the same wires as the screen. Then connect SD_MISO and SD_CS.'], ['A tela mostra uma cor cheia e o cartão grava um arquivo. Até o passo 3, ligue o RESET da tela em 3V3.', 'The screen shows a solid color and the card saves a file. Until step 3, tie the screen’s RESET to 3V3.'],
['Expansor, encoder e botão', 'Expander, encoder and button'], ['Na placa perfurada, estique os fios 3V3, GND, SDA e SCL. Os dois resistores de 4,7 kΩ de SDA e SCL entram já agora.', 'On the perfboard, run the 3V3, GND, SDA and SCL wires. The two 4.7 kΩ resistors for SDA and SCL go in now.'], ['Solde o soquete do MCP23017 e encaixe o chip com a meia-lua para cima.', 'Solder the MCP23017 socket and insert the chip with the notch at the top.'], ['Ligue SDA, SCL, 3V3, GND, RESET em 3V3 e A0, A1, A2 em GND.', 'Connect SDA, SCL, 3V3, GND, RESET to 3V3, and A0, A1, A2 to GND.'], ['Solde o capacitor de 100 nF entre os pinos 9 e 10.', 'Solder the 100 nF capacitor between pins 9 and 10.'], ['Ligue o encoder e o botão. Passe o RESET da tela para o pino 1.', 'Connect the encoder and the button. Move the screen’s RESET to pin 1.'], ['Uma busca I²C encontra o endereço 0x20, e os botões respondem.', 'An I²C scan finds address 0x20, and the buttons respond.'],
['Primeira câmera (CAM 3)', 'First camera (CAM 3)'], ['Estique os 12 fios de imagem ao lado dos quatro que já estão na placa.', 'Run the 12 image wires next to the four already on the board.'], ['Solde a barra fêmea da CAM 3, no meio.', 'Solder the female header for CAM 3, in the middle.'], ['Ligue o PWDN dela no pino 23 do MCP23017, com 4,7 kΩ para 3V3.', 'Connect its PWDN to pin 23 of the MCP23017, with 4.7 kΩ to 3V3.'], ['A imagem aparece na tela. Neste ponto você já tem uma câmera estilo DSi.', 'The image shows on the screen. At this point you already have a DSi-style camera.'],
['Segunda câmera (CAM 2)', 'Second camera (CAM 2)'], ['Solde a barra da CAM 2 nos mesmos fios.', 'Solder the header for CAM 2 to the same wires.'], ['PWDN dela no pino 22, com 4,7 kΩ para 3V3.', 'Its PWDN goes to pin 22, with 4.7 kΩ to 3V3.'], ['Alterne as duas várias vezes e meça o tempo.', 'Switch between them many times and measure how long it takes.'], ['As duas imagens saem limpas. Se houver riscos ou falha, VSYNC ou HREF não estão se soltando: pare aqui antes de soldar as outras.', 'Both images come out clean. If there are streaks or glitches, VSYNC or HREF is not being released: stop here before soldering the others.'],
['As outras três', 'The other three'], ['CAM 1 no pino 21, CAM 4 no pino 24, CAM 5 no pino 25.', 'CAM 1 on pin 21, CAM 4 on pin 24, CAM 5 on pin 25.'], ['Um resistor de 4,7 kΩ para 3V3 em cada PWDN.', 'One 4.7 kΩ resistor to 3V3 on each PWDN.'], ['As cinco fotos saem em sequência e balançam na tela.', 'The five photos come out in sequence and wiggle on the screen.'],
['Entrada USB de 5 V com fio grosso até o J1: 5 V nos furos 1 e 2, GND nos furos 3 e 4.', '5 V USB input to J1 with thick wire: 5 V to holes 1 and 2, GND to holes 3 and 4.'], ['Capacitor de 1000 µF entre 5 V e GND, com a faixa clara no GND.', '1000 µF capacitor between 5 V and GND, with the light stripe on GND.'], ['Diodo 1N5817 com a faixa virada para o ESP.', '1N5817 diode with the band facing the ESP.'], ['O pino 5V do ESP mede cerca de 4,7 V, e a câmera funciona no power bank.', 'The ESP’s 5V pin measures about 4.7 V, and the camera runs from the power bank.'],
['Veja na etiqueta ou no manual a ordem dos 5 fios. Na QR701 costumam ser GND, RX, TX, DTR e VH.', 'Check the label or manual for the order of the 5 wires. On the QR701 it is usually GND, RX, TX, DTR and VH.'], ['Ligue-a sozinha nos 5 V e meça o TXD parado contra o GND. Tem de dar perto de 3,3 V. Se der 5 V ou negativo, não ligue no ESP.', 'Power it on its own from 5 V and measure the idle TXD against GND. It should read close to 3.3 V. If it reads 5 V or negative, don’t connect it to the ESP.'], ['Emende o cabo nos fios do pé do conector: VH nos pinos 1 e 2, GND nos pinos 3 e 4, RX no 5 e TX no 6. O DTR fica solto, com a ponta isolada.', 'Splice the cable to the connector foot’s wires: VH to pins 1 and 2, GND to pins 3 and 4, RX to 5 and TX to 6. DTR stays loose, with its end insulated.'], ['Confira a polaridade com o multímetro. Com a câmera desligada, encoste o módulo por baixo e empurre até dar clique.', 'Check the polarity with the multimeter. With the camera off, bring the module up from below and push until it clicks.'], ['A foto sai impressa sem o ESP reiniciar.', 'The photo prints without the ESP restarting.'],
['Ligue o GPIO 38 do ESP no pino 1 do J3, com 4,7 kΩ dali para o GND.', 'Connect the ESP’s GPIO 38 to pin 1 of J3, with 4.7 kΩ from there to GND.'], ['Os 5 V vão no pino do meio e o GND no pino 3. Assim, encaixado ao contrário, ele só não acende.', '5 V goes to the middle pin and GND to pin 3. That way, if plugged in backwards, it simply won’t light.'], ['Confira com o multímetro: 5 V no meio e 0 V no pino 1 com a câmera parada.', 'Check with the multimeter: 5 V in the middle and 0 V on pin 1 while the camera is idle.'], ['Encaixe o flash e acenda por meio segundo.', 'Attach the flash and light it for half a second.'], ['O LED acende forte com o sinal de 3,3 V do ESP, apaga sozinho e o ESP não reinicia. Se ficar fraco, seu módulo quer 5 V no S: use um transistor.', 'The LED lights up bright from the ESP’s 3.3 V signal, turns off by itself and the ESP doesn’t restart. If it is dim, your module wants 5 V on S: use a transistor.'],
/* free pins */
['Pino de configuração na partida. Deixe livre.', 'Boot configuration pin. Leave it free.'], ['É o botão BOOT. Deixe livre.', 'This is the BOOT button. Leave it free.'], ['Define a tensão da memória na partida. Deixe livre.', 'Sets the memory voltage at boot. Leave it free.'], ['LED RGB em algumas versões da placa. Deixe livre.', 'RGB LED on some versions of the board. Leave it free.'], ['Usado pela PSRAM. Não ligue nada.', 'Used by the PSRAM. Don’t connect anything.'], ['USB do ESP. Deixe livre.', 'The ESP’s USB. Leave it free.'], ['Este pino fica sem ligação.', 'This pin is not connected.'],
/* parts */
['OV7670 sem FIFO', 'OV7670 without FIFO'], ['18 pinos, 640 × 480. Cinco na câmera e uma de reserva, do mesmo vendedor.', '18 pins, 640 × 480. Five in the camera and one spare, from the same seller.'], ['Placa de 44 pinos. O N16R8 traz os 8 MB de PSRAM que guardam as fotos. As duas fileiras de pinos têm de estar a 25,4 mm: há placas com 22,9 mm, que não encaixam.', '44-pin board. The N16R8 has the 8 MB of PSRAM that hold the photos. Its two rows of pins must be 25.4 mm apart: some boards have 22.9 mm and do not fit.'], ['Com soquete. Liga e desliga as câmeras e lê os botões.', 'With socket. Turns the cameras on and off and reads the buttons.'], ['Gire para escolher. Apertar o meio volta.', 'Turn to choose. Pressing the middle goes back.'], ['Botão 12 × 12 mm', '12 × 12 mm button'], ['Só para tirar a foto.', 'Just for taking the photo.'], ['Resistor 4,7 kΩ', '4.7 kΩ resistor'], ['Cinco nos PWDN, dois em SDA e SCL e um no flash.', 'Five on the PWDNs, two on SDA and SCL and one on the flash.'], ['Resistor 1 kΩ', '1 kΩ resistor'], ['No TXD da impressora.', 'On the printer’s TXD.'], ['Diodo 1N5817', '1N5817 diode'], ['Entre os 5 V e o ESP. A faixa fica do lado do ESP.', 'Between 5 V and the ESP. The band is on the ESP side.'], ['Capacitor 1000 µF, 10 V', '1000 µF, 10 V capacitor'], ['Segura os picos da impressora. A faixa clara é o GND.', 'Handles the printer’s peaks. The light stripe is GND.'], ['Capacitor 100 nF', '100 nF capacitor'], ['Cerâmico (104), colado no MCP23017.', 'Ceramic (104), right next to the MCP23017.'],
['Cabos jumper macho-fêmea, 20 cm', 'Male-female jumper cables, 20 cm'], ['Tira de 40: 8 para a tela, 3 para o flash (J3) e sobra. Junto, uma barra reta de 3 pinos, no flash.', 'Strip of 40: 8 for the screen, 3 for the flash (J3), with some to spare. Plus one straight 3-pin header, on the flash.'], ['Encaixe da impressora (J1)', 'Printer dock (J1)'], ['Barra fêmea de 6 pinos na câmera, barra macho de 6 pinos no módulo e 4 ímãs de 10 × 3 mm. Fio AWG 22 nos 5 V e no GND.', '6-pin female header in the camera, 6-pin male header in the module and four 10 × 3 mm magnets. AWG 22 wire for 5 V and GND.'], ['Entrada USB-C de 5 V', '5 V USB-C input'], ['Plaquinha de uns 14 × 14 mm com VBUS, GND e dois resistores de 5,1 kΩ. Sem os resistores, um cabo USB-C dos dois lados pode não dar energia.', 'Small board of about 14 × 14 mm with VBUS, GND and two 5.1 kΩ resistors. Without the resistors, a cable with USB-C on both ends may give no power.'], ['Para as cinco câmeras lado a lado.', 'For the five cameras side by side.'], ['Barras fêmea', 'Female headers'], ['Cinco de 2 × 9 e duas de 1 × 22, para encaixar câmeras e ESP.', 'Five 2 × 9 and two 1 × 22, to plug in the cameras and the ESP.'], ['Fio e estanho', 'Wire and solder'], ['Fio fino para sinais e um mais grosso para os 5 V.', 'Thin wire for signals and a thicker one for 5 V.'],
['Módulo LED branco 3 W, 5 V', 'White LED module, 3 W, 5 V'], ['Para o flash, opcional. Com 3 pinos (S, + e G) e placa de uns 30 × 23 mm. Precisa também de uma barra macho reta de 3 pinos.', 'For the flash, optional. With 3 pins (S, + and G) and a board of about 30 × 23 mm. It also needs a straight 3-pin male header.'], ['Ímã de neodímio 10 × 3 mm', '10 × 3 mm neodymium magnet'], ['Dois na câmera e dois no flash. Opcional, junto com o flash.', 'Two in the camera and two in the flash. Optional, along with the flash.'],
['Tela TFT 1,8" ST7735', '1.8" ST7735 TFT screen'], ['Você já tem. 128 × 160, vermelha, com leitor de cartão no verso.', '128 × 160, red board, with a card reader on the back.'], ['Tamanho grande, ou microSD com adaptador. Até 32 GB, em FAT32.', 'Full size, or microSD with an adapter. Up to 32 GB, FAT32.'], ['Alimenta a câmera e a impressora.', 'Powers the camera and the printer.'], ['Impressora QR701 TTL, 58 mm', 'QR701 TTL printer, 58 mm'], ['GOOJPRT QR701 TTL ou JP-QR701-TTL, 5 a 9 V. Não compre a RS232.', 'GOOJPRT QR701 TTL or JP-QR701-TTL, 5 to 9 V. Don’t buy the RS232 one.'], ['Papel térmico 57 × 30 mm', 'Thermal paper, 57 × 30 mm'], ['O 57 × 35 também serve pela ficha. O 57 × 40 não: o limite é 39 mm.', '57 × 35 also fits according to the datasheet. 57 × 40 doesn’t: the limit is 39 mm.'], ['À parte, não somado no total', 'Separate, not included in the total'],
/* wire list */
['Fio SDA', 'SDA wire'], ['Fio SCL', 'SCL wire'], ['3V3, por um resistor de 4,7 kΩ', '3V3, through a 4.7 kΩ resistor'], ['SCK da tela e SD_SCK', 'Screen SCK and SD_SCK'], ['SDA da tela e SD_MOSI', 'Screen SDA and SD_MOSI'], ['A0 da tela', 'Screen A0'], ['RESET da tela', 'Screen RESET'], ['VCC e LED da tela', 'Screen VCC and LED'], ['GND da tela', 'Screen GND'], ['CLK do encoder', 'Encoder CLK'], ['DT do encoder', 'Encoder DT'], ['SW do encoder', 'Encoder SW'], ['+ do encoder', 'Encoder +'], ['GND do encoder e uma perna do botão', 'Encoder GND and one leg of the button'], ['Outra perna do botão de foto', 'Other leg of the shutter button'], ['Pino 10, por um capacitor de 100 nF', 'Pin 10, through a 100 nF capacitor'], ['Entrada USB GND', 'USB input GND'], ['J1 pinos 1 e 2, com fio grosso', 'J1 pins 1 and 2, with thick wire'], ['J1 pinos 3 e 4 e ESP GND', 'J1 pins 3 and 4 and ESP GND'], ['J1 pinos 1 e 2', 'J1 pins 1 and 2'], ['J1 pinos 3 e 4', 'J1 pins 3 and 4'], ['ESP 5V, pelo diodo 1N5817 (faixa no ESP)', 'ESP 5V, through the 1N5817 diode (band on the ESP side)'], ['GND, pelo capacitor de 1000 µF (faixa no GND)', 'GND, through the 1000 µF capacitor (stripe on GND)'], ['TXD da impressora', 'Printer TXD'], ['RXD da impressora', 'Printer RXD'], ['GND da impressora', 'Printer GND'], ['VH da impressora', 'Printer VH'], ['GND, por um resistor de 4,7 kΩ', 'GND, through a 4.7 kΩ resistor'], ['J3 pino 2, no meio', 'J3 pin 2, in the middle'], ['S do módulo de LED', 'LED module S'], ['+ do módulo de LED', 'LED module +'], ['G do módulo de LED', 'LED module G'],
/* side panel */
['Liga estes pinos', 'Connects these pins'], ['Desmarcar', 'Untick'], ['Marcar como soldado', 'Mark as soldered'], ['Fechar', 'Close'], ['Ver de perto', 'Zoom in on it'], ['Teste antes de seguir', 'Test before moving on'], ['Anterior', 'Previous'], ['Próximo', 'Next'], ['Toque em um sinal para destacar o fio.', 'Tap a signal to highlight its wire.'], ['Como funciona', 'How it works'],
['As cinco câmeras usam os mesmos fios de imagem. O MCP23017 acorda uma, o ESP lê a foto, e ela volta a dormir. Depois vem a próxima.', 'The five cameras share the same image wires. The MCP23017 wakes one up, the ESP reads the photo, and it goes back to sleep. Then comes the next one.'], ['Teste aqui: o encoder troca de modo e o botão tira a foto.', 'Try it here: the encoder changes the mode and the button takes the photo.'], ['Por onde começar', 'Where to start'], ['Uma câmera, a tela, o encoder e o botão já fazem uma câmera estilo DSi. As outras entram depois.', 'One camera, the screen, the encoder and the button already make a DSi-style camera. The others come later.'], ['Montar passo a passo', 'Build step by step'],
['Montar o circuito em 3D', 'Build the circuit in 3D'],
['A placa compacta desse guia, de 17,5 × 3,8 cm, cabe nas skins de corpo clássico. As de formato próprio usam a de 18,2 × 6,2 cm.', 'The compact board in that guide, 17.5 × 3.8 cm, fits the classic-body skins. The own-shape ones use the 18.2 × 6.2 cm board.'],
['Bancada antiga', 'Old bench'],
['Circuito da caixa 12, com a placa maior e a tela de 1,8". O guia novo, com a placa compacta em 3D, está em', 'Circuit for case 12, with the larger board and the 1.8" screen. The new guide, with the compact board in 3D, is in'],
['Conectores da placa', 'Board connectors'],
['Tela maior', 'Bigger screen'],
/* circuit page: 3D build */
['Circuito e montagem da dsiCam', 'dsiCam circuit and assembly'],
['Circuito e montagem', 'Circuit and assembly'],
['Tudo numa placa perfurada de 17,5 × 3,8 cm, com o ESP32 e os módulos em conectores. Siga os passos: a placa e a câmera vão se montando em 3D.', 'Everything on a 17.5 × 3.8 cm perfboard, with the ESP32 and the modules on connectors. Follow the steps: the board and the camera build up in 3D.'],
['Esta placa cabe na caixa 13, a da tela maior, e nas 13 skins de corpo clássico. A caixa 12 e as skins de formato próprio usam a', 'This board fits case 13, the one with the bigger screen, and the 13 classic-body skins. Case 12 and the own-shape skins use the'],
['placa maior', 'larger board'],
[', com os mesmos pinos.', ', with the same pins.'],
['Lado das câmeras', 'Camera side'],
['Lado do ESP', 'ESP side'],
['Vista do passo', 'Step view'],
['Números dos furos', 'Hole numbers'],
['Ver a placa por outro lado', 'See the board from another side'],
['Cada fio com os dois furos, na ordem da montagem. Marque depois de soldar e testar com o multímetro.', 'Every wire with its two holes, in assembly order. Tick it after soldering and testing with the multimeter.'],
['Procurar por furo, sinal ou peça', 'Search by hole, signal or part'],
['Exemplo: K24, PWDN, encoder', 'Example: K24, PWDN, encoder'],
['Passo', 'Step'],
['O mesmo circuito em forma de esquema. Aqui os pinos seguem a função, não a posição na placa. Os oito resistores de 4k7 para 3V3 são uma peça só na placa, a rede A09-472J.', 'The same circuit as a schematic. Here the pins follow their function, not their place on the board. The eight 4k7 resistors to 3V3 are a single part on the board, the A09-472J network.'],
['Tela TFT + cartão', 'TFT screen + card'],
['SDI (ou SDA) e SD_MOSI', 'SDI (or SDA) and SD_MOSI'],
['DC (ou A0)', 'DC (or A0)'],
['100 µF de 3V3 para GND,', '100 µF from 3V3 to GND,'],
['perto da CAM 1', 'near CAM 1'],
['Câmera com resistores próprios', 'Cameras with their own resistors'],
['Algumas OV7670 já trazem dois resistores de 4,7 kΩ em SDA e SCL. Com cinco delas o sinal fica pesado e o MCP23017 pode falhar. Se a busca I²C falhar com as câmeras encaixadas, tire esses resistores de quatro delas.', 'Some OV7670 modules already have two 4.7 kΩ resistors on SDA and SCL. With five of them the signal gets heavy and the MCP23017 may fail. If the I²C scan fails with the cameras plugged in, remove those resistors from four of them.'],
['Em algumas telas o pino de dados se chama SDA em vez de SDI. Ele é do SPI e vai no GPIO11. O SDA das câmeras e do MCP23017 fica no GPIO40. Trocar os dois não queima nada, mas nada aparece.', 'On some screens the data pin is called SDA instead of SDI. It belongs to SPI and goes to GPIO11. The SDA of the cameras and the MCP23017 is on GPIO40. Swapping them burns nothing, but nothing shows up.'],
['O ESP fica atrás das câmeras 2 e 3 para os fios serem curtos. Corte cada um no tamanho, sem sobra.', 'The ESP sits behind cameras 2 and 3 to keep the wires short. Cut each one to length, with no slack.'],
['O circuito não foi montado. O ponto incerto é se VSYNC e HREF também se soltam quando a câmera desliga. O passo 18 da montagem existe para descobrir isso.', 'The circuit has not been built. The uncertain point is whether VSYNC and HREF also let go when a camera turns off. Step 18 exists to find that out.'],
['Rede de 8 resistores de 4,7 kΩ (A09-472J)', '8-resistor network, 4.7 kΩ (A09-472J)'],
['Uma peça de 9 pinos que troca oito resistores soltos: PWDN das cinco câmeras, SDA, SCL e SD_CS. Se não achar, use oito resistores de 4,7 kΩ em pé.', 'One 9-pin part that replaces eight loose resistors: PWDN of the five cameras, SDA, SCL and SD_CS. If you cannot find it, use eight 4.7 kΩ resistors standing up.'],
['Deixa o flash apagado quando a câmera liga ou o ESP reinicia.', 'Keeps the flash off when the camera starts or the ESP restarts.'],
['Resistor 47 Ω', '47 Ω resistor'],
['No XCLK, para o sinal chegar limpo às câmeras.', 'On XCLK, so the signal reaches the cameras clean.'],
['Capacitor 100 µF, 10 V', '100 µF, 10 V capacitor'],
['Entre 3V3 e GND, perto da CAM 1, longe do outro capacitor.', 'Between 3V3 and GND, near CAM 1, away from the other capacitor.'],
['Cabos jumper fêmea-fêmea, 20 cm', 'Female-female jumper cables, 20 cm'],
['Tira de 40: tela 8, encoder 5, cartão 4, flash 3, botão 2 e dados da impressora 2. Corte uma ponta quando o módulo não tiver pinos.', 'Strip of 40: screen 8, encoder 5, card 4, flash 3, button 2 and printer data 2. Cut one end off when the module has no pins.'],
['Dupla face, com furos metalizados. A placa pronta usa só 17,5 × 3,8 cm: de uma saem duas.', 'Double-sided, with plated holes. The finished board uses only 17.5 × 3.8 cm: one sheet makes two.'],
['Barra macho deitada (90°), 40 pinos', 'Right-angle male header, 40 pins'],
['Corte em pedaços de 8, 5, 4, 3, 2 e 2 para os módulos.', 'Cut into pieces of 8, 5, 4, 3, 2 and 2 for the modules.'],
['Borne de parafuso, 2 vias, 5,08 mm', '2-way screw terminal, 5.08 mm'],
['Um para a entrada de 5 V e outro para a força da impressora.', 'One for the 5 V input and one for the printer power.'],
['Tela TFT 2,8" ILI9341, 240 × 320', '2.8" ILI9341 TFT screen, 240 × 320'],
['Módulo MSP2807 de 86 × 50 mm, com leitor SD. Confira essa medida: algumas telas de 2,8" têm 81 × 51 mm e não cabem.', 'MSP2807 module, 86 × 50 mm, with SD reader. Check that size: some 2.8" screens are 81 × 51 mm and do not fit.'], ['Comprar na Eckstein', 'Buy at Eckstein'],
['Este navegador não conseguiu abrir o 3D. Tente outro, como Chrome, Edge ou Firefox.', 'This browser could not open the 3D view. Try another one, such as Chrome, Edge or Firefox.'],
/* parts of the compact board, in the 3D guide */
['Marque o que já tem e troque os preços pelos que encontrar. Só o da OV7670 (2 €) é real. Os outros são estimativa.', 'Tick what you already have and replace the prices with the ones you find. Only the OV7670 price (€2) is real. The others are estimates.'],
['Parafusos M3 e porca de 1/4"', 'M3 screws and 1/4" nut'],
['10 de 8 mm, 2 de 30 mm e, para os módulos, 3 de 16 mm. Os de 30 e 16 mm têm cabeça chata. A porca é a rosca do tripé.', '10 of 8 mm, 2 of 30 mm and, for the modules, 3 of 16 mm. The 30 and 16 mm ones are flat-head. The nut is the tripod thread.'],
['Cola instantânea e cola quente', 'Super glue and hot glue'],
['A instantânea prende as molduras, e a quente prende conectores e fios.', 'Super glue holds the frames, and hot glue holds connectors and wires.'],
['Barras fêmea 1 × 22 do ESP32', 'ESP32 1 × 22 female headers'],
['Soquete do MCP23017', 'MCP23017 socket'],
['Rede de 8 resistores de 4,7 kΩ', 'Network of 8 × 4.7 kΩ resistors'],
['Resistor de 47 Ω do XCLK', '47 Ω XCLK resistor'],
['Resistor de 1 kΩ da impressora', '1 kΩ printer resistor'],
['Resistor de 4,7 kΩ do flash', '4.7 kΩ flash resistor'],
['Capacitor de 1000 µF', '1000 µF capacitor'],
['Capacitor de 100 µF', '100 µF capacitor'],
['Capacitor de 100 nF', '100 nF capacitor'],
['Borne da entrada de 5 V', '5 V input terminal'],
['Borne da força da impressora', 'Printer power terminal'],
['Barra do botão de foto', 'Shutter button header'],
['Barra do encoder', 'Encoder header'],
['Barra do flash', 'Flash header'],
['Barra do cartão', 'Card header'],
['Barra da tela', 'Screen header'],
['Barra de dados da impressora', 'Printer data header'],
['Cabo do botão de foto', 'Shutter button cable'],
['Cabo do encoder', 'Encoder cable'],
['Cabo do flash', 'Flash cable'],
['Cabo do cartão', 'Card cable'],
['Cabo da tela', 'Screen cable'],
['Cabo de dados da impressora', 'Printer data cable'],
['Cabo da entrada USB-C', 'USB-C input cable'],
['Cabo de força da impressora', 'Printer power cable'],
['Barra fêmea 2 × 9 da CAM 1', '2 × 9 female header, CAM 1'],
['Barra fêmea 2 × 9 da CAM 2', '2 × 9 female header, CAM 2'],
['Barra fêmea 2 × 9 da CAM 3', '2 × 9 female header, CAM 3'],
['Barra fêmea 2 × 9 da CAM 4', '2 × 9 female header, CAM 4'],
['Barra fêmea 2 × 9 da CAM 5', '2 × 9 female header, CAM 5']
];
/* text with numbers or other text inside; the inner part goes through tr() */
const REGRAS = [
  [/^(\d+)\. (.+) \(atual\)$/, (_, n, t) => `${n}. ${tr(t)} (current)`], [/^(\d+)\. (.+)$/, (_, n, t) => `${n}. ${tr(t)}`],
  [/^: (.+)$/, (_, t) => ': ' + t.split(' · ').map(tr).join(' · ')], [/^(\d+) × (.+)$/, (_, n, t) => `${n} × ${tr(t)}`],
  [/^(Feito|Abrir|Já tenho|Tela da câmera|Quantidade|Peças escondidas): (.+)$/, (_, a, t) => ({ Feito: 'Done', Abrir: 'Open', 'Já tenho': 'I have it', 'Tela da câmera': 'Camera screen', Quantidade: 'Quantity', 'Peças escondidas': 'Hidden parts' })[a] + ': ' + tr(t)],
  [/^(\d+) de (\d+) na lista de fios\.$/, '$1 of $2 in the wire list.'], [/^(\d+) de (\d+) feitas\.$/, '$1 of $2 done.'], [/^Passo (\d+) de (\d+)$/, 'Step $1 of $2'],
  [/^Preço unitário de (.+) em euros$/, (_, t) => `Unit price of ${tr(t)} in euros`], [/^Ver (.+) na bancada$/, (_, t) => `Show ${tr(t)} on the bench`],
  [/^Liga e desliga a (CAM \d)\. Nível alto desliga\..*$/, 'Turns $1 on and off. High turns it off. The 4.7 kΩ resistor makes the camera start switched off.'], [/^PWDN da (CAM \d)$/, '$1 PWDN'],
  [/^Arquivo zip com (\d+) mesas da Ender 3 \((\d+),(\d+) MB\)$/, 'Zip file with $1 Ender 3 plates ($2.$3 MB)'], [/^Enfeite (\d+)$/, 'Ornament $1'], [/^Aro (\d) das lentes$/, 'Lens ring $1'],
  [/^Modelo 3D da dsiCam, versão (t?\d+)\. Arraste para girar\.$/, '3D model of the dsiCam, version $1. Drag to rotate.'], [/^Foto da versão (\d+)$/, 'Photo of version $1'],
  [/\b(p)inos ([\d, ]+) e (\d+)/gi, (_, p, a, b) => `${p}ins ${a} and ${b}`], [/\b(p)ino (\d+)/gi, '$1in $2'], [/ e pin /g, ' and pin '], [/ das cinco câmeras/g, ' on all five cameras'], [/ do MCP23017/g, ' on the MCP23017'], [/ da CAM /g, ' on CAM '],
  [/, com 4,7 kΩ para 3V3/, ', with 4.7 kΩ to 3V3'], [/, por 1 kΩ/, ', through 1 kΩ'], [/lado esquerdo/, 'left side'], [/lado direito/, 'right side'], [/^(\d+),(\d+) cm$/, '$1.$2 cm']
];

const origem = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en', guarda = { get() { try { return localStorage.getItem('dsicam.lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('dsicam.lang', v); } catch { /* sem armazenamento */ } } };
const url = new URL(location.href), pedida = url.searchParams.get('lang'), ok = l => l === 'pt' || l === 'en';
if (ok(pedida)) guarda.set(pedida);
const lingua = ok(pedida) ? pedida : ok(guarda.get()) ? guarda.get() : /^pt/i.test(navigator.language) ? 'pt' : 'en';
const paraEn = new Map(PARES), paraPt = new Map(PARES.map(([a, b]) => [b, a]));
const limpa = s => s.replace(/\s+/g, ' ').trim();
function tr(s) {
  if (lingua !== 'en' || typeof s !== 'string') return s;
  const k = limpa(s), r = paraEn.get(k); if (r !== undefined) return r;
  if (!/[a-z]/i.test(k)) return s;
  let t = k; for (const [re, por] of REGRAS) { const n = t.replace(re, por); if (n !== t && re.source[0] === '^') return n; t = n; }
  return t === k ? s : t;
}
const pagina = s => origem === lingua ? s : lingua === 'en' ? tr(s) : paraPt.get(limpa(s)) ?? s;

const ATR = ['aria-label', 'placeholder', 'alt'];
function texto(n) { const v = n.nodeValue; if (!v.trim()) return; const r = pagina(v); if (r !== v && limpa(v) !== r) n.nodeValue = /^\s*/.exec(v)[0] + r + /\s*$/.exec(v)[0]; }
function troca(raiz) {
  if (raiz.nodeType === 3) return texto(raiz);
  if (raiz.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(raiz.tagName)) return;
  const w = document.createTreeWalker(raiz, 5, { acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.tagName) ? 2 : 1 });
  for (let n = raiz; n; n = w.nextNode()) if (n.nodeType === 3) texto(n); else for (const a of ATR) atributo(n, a);
}
function atributo(n, a) { const v = n.getAttribute?.(a); if (v) { const r = pagina(v); if (r !== v) n.setAttribute(a, r); } }

document.documentElement.lang = lingua === 'pt' ? 'pt-BR' : 'en';
let capa = null;
if (origem !== lingua) { capa = document.createElement('style'); capa.textContent = 'body{visibility:hidden}'; document.head.append(capa); }
document.addEventListener('DOMContentLoaded', () => {
  try {
    document.title = pagina(document.title);
    if (lingua === 'pt') document.querySelectorAll('[data-pt]').forEach(e => { e.setAttribute(/^(IMG|VIDEO)$/.test(e.tagName) ? 'src' : 'href', e.dataset.pt); if (e.dataset.ptPoster) e.poster = e.dataset.ptPoster; });
    if (origem !== lingua) {
      troca(document.body);
      new MutationObserver(ms => { for (const m of ms) if (m.type === 'attributes') atributo(m.target, m.attributeName); else if (m.type === 'characterData') texto(m.target); else m.addedNodes.forEach(troca); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
    }
    const barra = document.querySelector('.site div'), outra = lingua === 'pt' ? 'en' : 'pt';
    if (barra) {
      const a = document.createElement('a'), u = new URL(location.href); u.searchParams.set('lang', outra);
      a.href = u.href; a.lang = a.hreflang = outra; a.className = 'lingua'; a.textContent = outra === 'pt' ? 'Português' : 'English'; barra.append(a);
    }
  } finally { capa?.remove(); }
});
window.tr = tr; window.lingua = lingua;
})();
