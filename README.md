<p align="right"><b>English</b> · <a href="README.pt.md">Português</a></p>

<h1 align="center">dsiCam</h1>

<p align="center">A homemade <b>5-lens camera</b> that takes wobbling 3D GIFs.<br>Built around an ESP32-S3, with the look of an early-2000s handheld.</p>

<p align="center">
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/?lang=en"><b>Website</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en"><b>3D model and VR</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en"><b>Build it in 3D</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=en"><b>Pick a skin</b></a> ·
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=en"><b>Try the screen</b></a>
</p>

<p align="center">
  <a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en"><img src="docs/img/explode.gif" width="800" alt="The camera spins while its parts pull apart and come back together. Click to open it in 3D"></a>
</p>

Five cheap OV7670 cameras sit side by side and fire one after another. Each one sees the scene from a slightly different angle, so playing the five photos in a loop makes the picture wobble in 3D: a *wigglegram*. The resolution is the same as the Nintendo DSi, 640 × 480.

> [!WARNING]
> **Work in progress.** The case, the circuit and the screen are designed, but nothing has been printed or built yet, and the [test sketches](codigo) have not run on a real board. [Help is welcome](#help-wanted).

## What is a wigglegram?

It is a few photos of the same moment, taken from slightly different angles and played in a loop. Near things move more than far ones, so your eyes read depth without any glasses:

| Five photos, like the dsiCam | Rolling Bridge, London | Yosemite, 1903 |
|---|---|---|
| ![Wiggling photo of three carved monkeys](docs/img/wigglegrams/monkeys.gif) | ![Wiggling photo of the Rolling Bridge in London](docs/img/wigglegrams/rolling-bridge.gif) | ![Wiggling photo of Theodore Roosevelt and John Muir in Yosemite](docs/img/wigglegrams/yosemite-1903.gif) |
| <sub>[SixSigma](https://commons.wikimedia.org/wiki/File:Threewisemonkey.gif), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)</sub> | <sub>[Albin Olsson](https://commons.wikimedia.org/wiki/File:The_Rolling_Bridge_wigglegram.gif), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)</sub> | <sub>[Underwood & Underwood](https://commons.wikimedia.org/wiki/File:Teddy_Roosevelt_and_John_Muir_Yosemite_stereography_wiggle_3D.gif), public domain, cropped</sub> |

These were made by other people, to show the idea. The dsiCam has not taken its first one yet. The monkeys use five photos going back and forth, which is what the dsiCam will do. The other two use only two photos, so they shake more.

## What it has

- **5 OV7670 cameras**, about €2 each
- **Three modes:** wigglegram, single photo, and overlay, which shows the previous photo on top to line up the next one
- **2.8" screen** with an SD card slot, a dial and a shutter button
- **Two optional modules:** a flash on top and a thermal printer below that docks with a click
- **3D-printed case** for an Ender 3, with no supports and one color per part
- **USB-C power** from an external power bank

The current camera costs **about €110 with shipping and import fees** to mainland Portugal (December 2026), including the 2.8" screen, from [Eckstein](https://eckstein-shop.de/28inch-TFT-Touchscreen-Display-Modul-ILI9341-240x320-mit-SPI-Schnittstelle-EN). That leaves out the flash, the printer (about €24), the memory card, the power bank and filament. You can buy it in two rounds: about €70 to test two cameras, and the rest only if that works. Parts, shops, prices and what still needs checking are in the [shopping list](docs/compras-dsicam.xlsx).

| Complete | Camera only | Inside | Back |
|---|---|---|---|
| ![Camera with flash and printer](docs/img/camera-completa.png) | ![Camera without the modules](docs/img/so-a-camera.png) | ![The five cameras on the board](docs/img/por-dentro.png) | ![Screen and dial](docs/img/costas.png) |

## Pick your skin

<p align="center"><a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=en"><img src="docs/img/skins/todas.png" width="100%" alt="The 26 skins side by side. Click to spin them in 3D"></a></p>

Build the camera with the look you like. There are 26: 13 with a shape of their own, from a whale to a cathedral, and 13 on the classic body. [Spin them in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?lang=en), pick one and download its zip. It has the Ender 3 plates, one colour per file, and [a guide with the colours, screws and assembly](skins).

The skins use the same 2.8" screen. Nobody has printed one yet.

## The screen

<p align="center"><a href="https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=en"><img src="docs/img/screen.gif" width="480" alt="The camera menu, a photo, the resulting GIF, the album and printing. Click to try it"></a></p>

It is drawn at 160 × 128 pixels and stretched to fill the 320 × 240 screen. It is inspired by the DSi and DS menus, with 28 themes: Garden, Vapor and one for each [skin](skins). You can [use it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=en).

<details>
<summary>See every screen</summary>

![Camera screens in the Garden and Vapor themes](docs/img/screens.png)

![A theme for every skin](docs/img/skins/telas/todas.png)

</details>

## Hold it in VR

Open the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en) in your headset's browser and tap **Enter VR**, or **Place in my room** to see the camera on your own table. It appears at real size, and you can pull it apart with your hands.

| To do this | With your hands | With controllers |
|---|---|---|
| Grab the camera | Pinch thumb and index finger | Trigger |
| Pull the parts apart | Grab with both hands and pull | Same, or thumbstick up |
| Grab a loose part | Pinch it | Trigger |
| Move everything once it is apart | Pinch empty space | Grip button |
| Put a part back | Let go near its place | Same |

The panel lets you remove the flash and the printer, look inside, show the dimensions, and switch the two-handed pull to resizing.

## The circuit

The five cameras share the same image wires. An MCP23017 wakes one up, the ESP32 reads its photo, and it goes back to sleep. Then comes the next one.

![Wiring diagram](docs/wiring.svg)

Before connecting anything:

- **Printer:** only the **TTL** version. The RS232 one looks identical and will kill the ESP32.
- **Flash:** on only during the photo, 5 seconds at most. The LED gets hot and the plastic softens.
- **Get a second opinion:** the circuit has not been tested. Show it to someone who knows electronics before powering it.

## Build your own

| I want to... | Go to |
|---|---|
| See the parts, pins and warnings | [Parts and wiring](docs/parts-and-wiring.md) |
| Buy the parts | [Shopping list](docs/compras-dsicam.xlsx), an Excel file in Portuguese with shops in Portugal, links and warnings |
| Test each part as you connect it | [Test sketches](codigo) for the Arduino IDE |
| Check that everything fits before printing the case | [Fit test](3d/teste-de-encaixe/README.md): a single plate, about 70 g |
| Print the case | [3d](3d) for ready-made `.3mf` plates, [3d/stl](3d/stl) for single parts |
| Give the camera another look | [Skins](skins): 26 looks with ready-made plates and a guide |
| Build the board and camera step by step in 3D | [Circuit and assembly](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en) |
| Build case 12, with the 1.8" screen and the larger board | [Assembly](docs/assembly.md) |
| Browse the older designs | [Gallery](https://evon09.github.io/DsCam-Wigglegrams-/versoes/?lang=en), or the [versoes](versoes) folder |

Folder and file names are in Portuguese: `versoes` means versions, `mesa` means print plate, `codigo` means code.

The site also works offline: choose **Code > Download ZIP** and double-click `index.html`. Only VR needs the online address.

## Roadmap

- [x] Choose the parts and design the circuit
- [x] Design the case, the flash and the printer module
- [x] Design the screen
- [x] Put the 3D model on the web and in VR
- [ ] Print the case and check the fit
- [ ] Test one camera, then two on the same bus
- [x] Write a [test sketch](codigo) for each build step
- [ ] Write the final firmware, with menus and album
- [ ] Turn the five photos into a GIF
- [ ] Connect the printer and the flash

## Help wanted

Open an [issue](https://github.com/Evon09/DsCam-Wigglegrams-/issues) in English or Portuguese. The most useful things right now:

- **Circuit review.** The biggest open question is whether the OV7670 releases VSYNC and HREF when it is powered down, since all five share those wires.
- **Firmware.** Run the [test sketches](codigo) on a real board and tell what happened. Encoding the GIF is still to be written.

## How the design changed

| 1 to 4. Square box | 5. Zen garden | 6. Cloud | 7. Pebble | 12. Fewer screws | 13. Bigger screen (current) |
|---|---|---|---|---|---|
| ![Square box](versoes/4-caixa-com-impressora-ttl/foto.png) | ![Zen garden](versoes/5-jardim-zen/foto.png) | ![Cloud](versoes/6-nuvem/foto.png) | ![Pebble](versoes/7-seixo-com-flash/foto.png) | ![Fewer screws](versoes/12-menos-parafusos/foto.png) | ![Bigger screen](versoes/13-tela-maior/foto.png) |

Every version is kept in [versoes](versoes), with its own print files and circuit.

## License

[MIT](LICENSE). You can use, change and share the code, the 3D files and the circuit, as long as you keep the copyright notice. The example photos in `docs/img/wigglegrams` are not part of it: each keeps the license shown under it.

A personal project, made with help from Claude. Not affiliated with Nintendo. The 3D viewer uses [three.js](https://threejs.org), under the MIT license.
