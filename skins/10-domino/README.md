**English** · [Português](README.pt.md)

# Domino

**Clean** · own shape

Two matching blocks, one on top of the other, and one orange dot. Only three colours.

![Domino](../../docs/img/skins/10-domino.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=10&lang=en) · [Download everything](10-domino.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Domino](../../docs/img/skins/telas/10-domino.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=10&lang=en). On the camera, set `TEMA` to `10` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| light grey | 390 g |
| white | 200 g |
| orange | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | white | Camera front, Printer front |
| [mesa2-branco.3mf](mesa2-branco.3mf) | white | Flash front, Flash window |
| [mesa3-cinza-claro.3mf](mesa3-cinza-claro.3mf) | light grey | Printer back, Printer frame, Lens ring 1, Clip × 4 |
| [mesa4-cinza-claro.3mf](mesa4-cinza-claro.3mf) | light grey | Camera back, Flash back, Lens ring 2, Lens ring 4, Lens ring 5, Encoder dial |
| [mesa5-laranja.3mf](mesa5-laranja.3mf) | orange | Lens ring 3, Shutter button |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 194 mm.

No flash or no printer? Delete their parts in the slicer before printing.

## Hardware

- 9 M3 × 8 mm pan-head screws
- 4 M3 × 30 mm flat-head screws, to close the camera and the modules
- 6 magnets, 10 × 3 mm
- A **2.8" ILI9341 SPI screen, 240 × 320**, with a card reader (sold as MSP2806 or MSP2807). The 1.8" one does not fit this skin

The rest of the electronics is the same for every skin: see [parts and wiring](../../docs/parts-and-wiring.md).

## Assembly

1. Glue the lens rings into the front holes before fitting the cameras: glue fumes fog the lenses.
2. Glue the white window into the flash front.
3. Check which way each magnet faces before gluing: the pairs must pull together.
4. Hold the screen and the encoder with the four clips.
5. Follow the [step by step](../../docs/assembly.md) for the board and the wires. Its pictures and closing order are for the classic body, so use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=10&lang=en) to see where each part goes.
6. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

Lay the card in the channel on the back, contacts facing you, and push it down with your thumb. If it jams, turn it over, never force it. Pull it up to take it out. It fits an SD card or a microSD in an adapter.
