<p align="right"><a href="README.md">English</a> · <b>Português</b></p>

<h1 align="center">dsiCam</h1>

<p align="center">Uma câmera caseira de <b>5 lentes</b> que faz GIFs 3D que balançam.<br>Feita com um ESP32-S3 e com cara de portátil dos anos 2000.</p>

<p align="center">
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/?lang=pt"><b>Site</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=pt"><b>Modelo 3D e VR</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=pt"><b>Montagem em 3D</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=pt"><b>Escolher a skin</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=pt"><b>Testar a tela</b></a>
</p>

<p align="center">
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=pt"><img src="docs/img/explode.gif" width="800" alt="A câmera gira enquanto as peças se separam e voltam para o lugar. Clique para abrir em 3D"></a>
</p>

Cinco câmeras OV7670 baratas ficam lado a lado e disparam uma depois da outra. Cada uma vê a cena de um ângulo um pouco diferente, então as cinco fotos em sequência fazem a imagem balançar em 3D: é o *wigglegram*. A resolução é a mesma do Nintendo DSi, 640 × 480.

> [!WARNING]
> **Projeto em andamento.** A caixa, o circuito e a tela já estão desenhados, mas nada foi impresso nem montado, e os [códigos de teste](codigo/README.pt.md) ainda não rodaram numa placa de verdade. [Ajuda é bem-vinda](#procura-se-ajuda).

## O que é um wigglegram?

São algumas fotos do mesmo momento, tiradas de ângulos um pouco diferentes e repetidas em sequência. O que está perto se mexe mais do que o que está longe, e o olho enxerga profundidade sem precisar de óculos:

| Cinco fotos, como a dsiCam | Rolling Bridge, Londres | Yosemite, 1903 |
|---|---|---|
| ![Foto que balança de três macacos esculpidos](docs/img/wigglegrams/monkeys.gif) | ![Foto que balança da Rolling Bridge, em Londres](docs/img/wigglegrams/rolling-bridge.gif) | ![Foto que balança de Theodore Roosevelt e John Muir em Yosemite](docs/img/wigglegrams/yosemite-1903.gif) |
| <sub>[SixSigma](https://commons.wikimedia.org/wiki/File:Threewisemonkey.gif), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)</sub> | <sub>[Albin Olsson](https://commons.wikimedia.org/wiki/File:The_Rolling_Bridge_wigglegram.gif), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)</sub> | <sub>[Underwood & Underwood](https://commons.wikimedia.org/wiki/File:Teddy_Roosevelt_and_John_Muir_Yosemite_stereography_wiggle_3D.gif), domínio público, recortada</sub> |

Estes foram feitos por outras pessoas, para mostrar a ideia. A dsiCam ainda não tirou o primeiro dela. Os macacos usam cinco fotos em vai e volta, que é o que a dsiCam vai fazer. Os outros dois usam só duas, por isso tremem mais.

## O que ela tem

- **5 câmeras OV7670** de uns 2 € cada
- **Três modos:** wigglegram, foto normal e sobreposição, que mostra a foto anterior por cima para alinhar a próxima
- **Tela de 2,8"** com cartão SD, um dial e um botão de foto
- **Dois módulos opcionais:** flash em cima e impressora térmica embaixo, que prende com um clique
- **Caixa impressa em 3D** numa Ender 3, sem suporte e com uma cor por peça
- **Energia por USB-C**, com power bank por fora

A câmera atual sai por **uns 110 € com envio e taxas de importação** para Portugal continental (dezembro de 2026), já com a tela de 2,8", da [Eckstein](https://eckstein-shop.de/28inch-TFT-Touchscreen-Display-Modul-ILI9341-240x320-mit-SPI-Schnittstelle-EN). Ficam de fora o flash, a impressora (uns 24 €), o cartão, o power bank e o filamento. Dá para comprar em duas vezes: uns 70 € para testar duas câmeras, e o resto só se isso funcionar. As peças, as lojas, os preços e o que falta confirmar estão na [lista de compras](docs/compras-dsicam.xlsx).

| Completa | Só a câmera | Por dentro | Costas |
|---|---|---|---|
| ![Câmera com flash e impressora](docs/img/camera-completa.png) | ![Câmera sem os módulos](docs/img/so-a-camera.png) | ![As cinco câmeras na placa](docs/img/por-dentro.png) | ![Tela e dial](docs/img/costas.png) |

## Escolha a sua skin

<p align="center"><a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=pt"><img src="docs/img/skins/todas.png" width="100%" alt="As 26 skins lado a lado. Clique para girar em 3D"></a></p>

Monte a câmera com a cara que você quiser. São 26: 13 com formato próprio, de uma baleia a uma catedral, e 13 no corpo clássico. [Gire todas em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=pt), escolha uma e baixe o zip dela. Vêm as mesas da Ender 3, uma cor por arquivo, e [um guia com as cores, os parafusos e a montagem](skins/README.pt.md).

As skins usam a mesma tela de 2,8". Ninguém imprimiu nenhuma ainda.

## A tela

<p align="center"><a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=pt"><img src="docs/img/tela.gif" width="480" alt="Menu da câmera, foto, GIF pronto, álbum e impressão. Clique para testar"></a></p>

São 160 × 128 pontos, ampliados para encher a tela de 320 × 240, com o jeito dos menus do DSi e do DS, em 28 temas: Jardim, Vapor e um para cada [skin](skins/README.pt.md). Dá para [testar no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=pt).

<details>
<summary>Ver todas as telas</summary>

![Telas da câmera](docs/img/telas.png)

![Um tema para cada skin](docs/img/skins/telas/todas.png)

</details>

## No óculos VR

Abra o [Modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=pt) no navegador do próprio óculos e toque em **Entrar em VR**, ou em **Pôr na minha sala** para ver a câmera em cima da sua mesa. Ela aparece em tamanho real, e dá para desmontar com as mãos.

| Gesto | Com as mãos | Com os controles |
|---|---|---|
| Pegar a câmera | Junte o polegar e o indicador | Gatilho |
| Separar as peças | Pegue com as duas mãos e puxe | Igual, ou alavanca para cima |
| Pegar uma peça solta | Junte os dedos nela | Gatilho |
| Mover tudo com as peças separadas | Junte os dedos no vazio | Botão lateral |
| Devolver uma peça | Solte perto do lugar dela | Igual |

No painel dá para tirar o flash e a impressora, ver por dentro, mostrar as medidas e trocar o puxão das duas mãos para mudar o tamanho.

## O circuito

As cinco câmeras dividem os mesmos fios de imagem. O MCP23017 acorda uma, o ESP32 lê a foto, e ela volta a dormir. Depois vem a próxima.

![Esquema das ligações](docs/ligacoes.svg)

Antes de ligar qualquer coisa:

- **Impressora:** só a versão **TTL**. A RS232 é igual por fora e queima o ESP32.
- **Flash:** aceso só durante a foto, no máximo 5 segundos. O LED esquenta e o plástico amolece.
- **Peça uma segunda opinião:** o circuito ainda não foi testado. Mostre para alguém que entende antes de ligar.

## Para montar a sua

| Quero... | Vá em |
|---|---|
| Ver as peças, os pinos e os cuidados | [Peças e ligações](docs/projeto.md) |
| Comprar as peças | [Lista de compras](docs/compras-dsicam.xlsx) em Excel, com lojas em Portugal, links e avisos |
| Testar cada peça ao ligar | [Códigos de teste](codigo/README.pt.md) para o Arduino IDE |
| Ver se tudo encaixa antes de imprimir a caixa | [Teste de encaixe](3d/teste-de-encaixe/README.pt.md): uma mesa só, uns 70 g |
| Imprimir a caixa | [3d](3d): mesas prontas em `.3mf` e peças soltas em [3d/stl](3d/stl) |
| Escolher outra cara para a câmera | [Skins](skins/README.pt.md): 26 visuais com mesas prontas e guia |
| Montar a placa e a câmera passo a passo, em 3D | [Circuito e montagem](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=pt) |
| Montar a caixa 12, com a tela de 1,8" e a placa maior | [Montagem](docs/montagem.md) |
| Ver os desenhos antigos | [Galeria](https://evon09.github.io/DsCam-Wigglegrams-/versoes/?lang=pt), ou a pasta [versoes](versoes) |

O site também funciona sem internet: baixe tudo em **Code > Download ZIP** e dê dois cliques no `index.html`. Só o modo VR precisa do endereço da internet.

## O que falta

- [x] Escolher as peças e desenhar o circuito
- [x] Desenhar a caixa, o flash e o módulo da impressora
- [x] Desenhar a tela
- [x] Pôr o modelo 3D na internet e em VR
- [ ] Imprimir a caixa e conferir os encaixes
- [ ] Testar uma câmera, depois duas no mesmo barramento
- [x] Escrever um [código de teste](codigo/README.pt.md) para cada etapa
- [ ] Escrever o programa final, com menus e álbum
- [ ] Juntar as cinco fotos num GIF
- [ ] Ligar a impressora e o flash

## Procura-se ajuda

Abra uma [issue](https://github.com/Evon09/DsCam-Wigglegrams-/issues) em português ou inglês. O que mais ajuda agora:

- **Revisão do circuito.** A maior dúvida é se a OV7670 solta VSYNC e HREF quando é desligada, já que as cinco dividem esses fios.
- **Programa.** Rodar os [códigos de teste](codigo/README.pt.md) numa placa de verdade e contar o que aconteceu. Montar o GIF ainda falta.

## Como o desenho mudou

| 1 a 4. Caixa quadrada | 5. Jardim zen | 6. Nuvem | 7. Seixo | 12. Menos parafusos | 13. Tela maior (atual) |
|---|---|---|---|---|---|
| ![Caixa quadrada](versoes/4-caixa-com-impressora-ttl/foto.png) | ![Jardim zen](versoes/5-jardim-zen/foto.png) | ![Nuvem](versoes/6-nuvem/foto.png) | ![Seixo](versoes/7-seixo-com-flash/foto.png) | ![Menos parafusos](versoes/12-menos-parafusos/foto.png) | ![Tela maior](versoes/13-tela-maior/foto.png) |

Todas as versões estão guardadas em [versoes](versoes), com os arquivos de impressão e o circuito de cada época.

## Licença

[MIT](LICENSE). Você pode usar, mudar e compartilhar o código, os arquivos 3D e o circuito, desde que mantenha o aviso de autoria. As fotos de exemplo em `docs/img/wigglegrams` ficam de fora: cada uma segue a licença escrita embaixo dela.

Projeto pessoal, feito com a ajuda do Claude. Não tem ligação com a Nintendo. O visualizador 3D usa o [three.js](https://threejs.org), de licença MIT.
