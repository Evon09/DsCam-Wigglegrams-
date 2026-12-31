**English** · [Português](README.pt.md)

# Boombox

**Shibuya funk** · own shape

A boombox with a handle. The lenses are the speakers and the flash snaps onto the front with magnets.

![Boombox](../../docs/img/skins/13-boombox.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=13&lang=en) · [Download everything](13-boombox.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Boombox](../../docs/img/skins/telas/13-boombox.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=13&lang=en). On the camera, set `TEMA` to `13` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| black | 430 g |
| orange | 150 g |
| lime | 50 g |
| pink | 20 g |
| white | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-laranja.3mf](mesa1-laranja.3mf) | orange | Camera front, Ornament 2 |
| [mesa2-preto.3mf](mesa2-preto.3mf) | black | Camera back, Flash cover, Lens ring 1, Lens ring 5, Ornament 1, Clip × 4 |
| [mesa3-preto.3mf](mesa3-preto.3mf) | black | Printer back, Printer front |
| [mesa4-lima.3mf](mesa4-lima.3mf) | lime | Printer frame, Flash body, Lens ring 4, Lens ring 2 |
| [mesa5-rosa.3mf](mesa5-rosa.3mf) | pink | Lens ring 3, Encoder dial, Shutter button |
| [mesa6-branco.3mf](mesa6-branco.3mf) | white | Flash window |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 208 mm.

## Hardware

- 9 M3 × 8 mm pan-head screws
- 4 M3 × 30 mm flat-head screws, to close the camera and the modules
- 8 magnets, 10 × 3 mm
- A **2.8" ILI9341 SPI screen, 240 × 320**, with a card reader (sold as MSP2806 or MSP2807). The 1.8" one does not fit this skin

The rest of the electronics is the same for every skin: see [parts and wiring](../../docs/parts-and-wiring.md).

## Assembly

1. Glue the lens rings into the front holes before fitting the cameras: glue fumes fog the lenses.
2. Glue each ornament into the recess with its shape. Some come off the bed as several small pieces.
3. Glue the white window into the flash front.
4. Check which way each magnet faces before gluing: the pairs must pull together.
5. Hold the screen and the encoder with the four clips.
6. Follow the [step by step](../../docs/assembly.md) for the board and the wires. Its pictures and closing order are for the classic body, so use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=13&lang=en) to see where each part goes.
7. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

Lay the card in the channel on the back, contacts facing you, and push it down with your thumb. If it jams, turn it over, never force it. Pull it up to take it out. It fits an SD card or a microSD in an adapter.
