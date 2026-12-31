**English** · [Português](README.pt.md)

# Flower Bed

**Solarpunk** · own shape

Five flowers in a row. The pot prints and the tallest sunflower is the flash.

![Flower Bed](../../docs/img/skins/07-canteiro.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=07&lang=en) · [Download everything](07-canteiro.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Flower Bed](../../docs/img/skins/telas/07-canteiro.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=07&lang=en). On the camera, set `TEMA` to `7` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| terracotta | 220 g |
| green | 190 g |
| cream | 170 g |
| yellow | 50 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-verde.3mf](mesa1-verde.3mf) | green | Camera front, Flash back |
| [mesa2-amarelo.3mf](mesa2-amarelo.3mf) | yellow | Flash front, Lens ring 1, Lens ring 3, Lens ring 5, Encoder dial, Shutter button |
| [mesa3-creme.3mf](mesa3-creme.3mf) | cream | Camera back, Printer frame, Flash window, Ornament 1 |
| [mesa4-creme.3mf](mesa4-creme.3mf) | cream | Lens ring 4, Lens ring 2, Clip × 4 |
| [mesa5-terracota.3mf](mesa5-terracota.3mf) | terracotta | Printer back |
| [mesa6-terracota.3mf](mesa6-terracota.3mf) | terracotta | Printer front |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 212 mm. That nearly fills the bed, so leave the brim off.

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
6. Follow the [step by step](../../docs/assembly.md) for the board and the wires. Its pictures and closing order are for the classic body, so use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=07&lang=en) to see where each part goes.
7. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

Lay the card in the channel on the back, contacts facing you, and push it down with your thumb. If it jams, turn it over, never force it. Pull it up to take it out. It fits an SD card or a microSD in an adapter.
