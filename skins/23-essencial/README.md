**English** · [Português](README.pt.md)

# Essential

**Clean** · classic body

No ornaments. Just light grey and three touches of orange.

![Essential](../../docs/img/skins/23-essencial.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=23&lang=en) · [Download everything](23-essencial.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Essential](../../docs/img/skins/telas/23-essencial.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=23&lang=en). On the camera, set `TEMA` to `23` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| white | 270 g |
| light grey | 260 g |
| orange | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | white | Camera front, Printer module, USB-C frame, Clip × 3 |
| [mesa2-branco.3mf](mesa2-branco.3mf) | white | Flash module, Encoder dial, Lens panel, Shutter button frame, SD card frame, Flash port frame, Printer port frame, Clip |
| [mesa3-cinza-claro.3mf](mesa3-cinza-claro.3mf) | light grey | Camera back, Printer module cover |
| [mesa4-cinza-claro.3mf](mesa4-cinza-claro.3mf) | light grey | Printer frame, Lens bezel, Flash cover |
| [mesa5-laranja.3mf](mesa5-laranja.3mf) | orange | Printer latch, Middle lens ring, Shutter button |
| [mesa6-branco.3mf](mesa6-branco.3mf) | white | Connector foot |
| [mesa7-branco.3mf](mesa7-branco.3mf) | white | Flash window |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 208 mm. Use 100% infill for the camera back and the printer module cover: their hooks must be solid.

No flash or no printer? Delete their parts in the slicer before printing.

## Hardware

- 10 M3 × 8 mm pan-head screws
- 2 M3 × 30 mm flat-head screws, to close the camera
- 3 M3 × 16 mm flat-head screws: 2 in the printer and 1 in the flash
- 8 magnets, 10 × 3 mm
- 1 tripod nut, 1/4"
- A **2.8" ILI9341 SPI screen, 240 × 320**, with a card reader (sold as MSP2806 or MSP2807). The 1.8" one does not fit this skin

The rest of the electronics is the same for every skin: see [parts and wiring](../../docs/parts-and-wiring.md).

## Assembly

1. Glue the card, button, USB-C and dock frames and the middle lens ring before the electronics go in.
2. Glue the white window into the flash front.
3. Check which way each magnet faces before gluing: the pairs must pull together.
4. Hold the screen and the encoder with the four clips.
5. Follow the [3D step by step](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en) for the board, the wires and the closing order.
6. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

It goes straight down through the slot in the top. If the flash is in the way, take the flash off first.
