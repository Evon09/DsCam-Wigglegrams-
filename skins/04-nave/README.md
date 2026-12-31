**English** · [Português](README.pt.md)

# Starship

**Sci-fi** · own shape

A starship console with two grips. The printer slides in between them and the dial sits under your thumb.

![Starship](../../docs/img/skins/04-nave.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=04&lang=en) · [Download everything](04-nave.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Starship](../../docs/img/skins/telas/04-nave.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=04&lang=en). On the camera, set `TEMA` to `4` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| graphite | 450 g |
| white | 170 g |
| orange | 10 g |
| cyan | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | white | Camera front |
| [mesa2-branco.3mf](mesa2-branco.3mf) | white | Printer frame, Flash window |
| [mesa3-grafite.3mf](mesa3-grafite.3mf) | graphite | Camera back |
| [mesa4-grafite.3mf](mesa4-grafite.3mf) | graphite | Printer back, Printer front, Clip × 4 |
| [mesa5-grafite.3mf](mesa5-grafite.3mf) | graphite | Flash back, Flash front, Lens ring 1 |
| [mesa6-laranja.3mf](mesa6-laranja.3mf) | orange | Encoder dial, Shutter button, Ornament 2 |
| [mesa7-ciano.3mf](mesa7-ciano.3mf) | cyan | Ornament 1, Ornament 3 |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 216 mm. That nearly fills the bed, so leave the brim off.

No flash or no printer? Delete their parts in the slicer before printing.

## Hardware

- 9 M3 × 8 mm pan-head screws
- 5 M3 × 30 mm flat-head screws, to close the camera and the modules
- 6 magnets, 10 × 3 mm
- A **2.8" ILI9341 SPI screen, 240 × 320**, with a card reader (sold as MSP2806 or MSP2807). The 1.8" one does not fit this skin

The rest of the electronics is the same for every skin: see [parts and wiring](../../docs/parts-and-wiring.md).

## Assembly

1. Glue the lens rings into the front holes before fitting the cameras: glue fumes fog the lenses.
2. Glue each ornament into the recess with its shape. Some come off the bed as several small pieces.
3. Glue the white window into the flash front.
4. Check which way each magnet faces before gluing: the pairs must pull together.
5. Hold the screen and the encoder with the four clips.
6. Follow the [step by step](../../docs/assembly.md) for the board and the wires. Its pictures and closing order are for the classic body, so use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=04&lang=en) to see where each part goes.
7. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

Take the flash off first: the card uses the same rail. Lay the card in the channel on the back, contacts facing you, and push it down with your thumb. If it jams, turn it over, never force it. Pull it up to take it out. It fits an SD card or a microSD in an adapter.
