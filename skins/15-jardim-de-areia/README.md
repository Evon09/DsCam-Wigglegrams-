**English** · [Português](README.pt.md)

# Sand Garden

**Technozen** · classic body

Raked sand, sage green and a bamboo stem on the back.

![Sand Garden](../../docs/img/skins/15-jardim-de-areia.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=15&lang=en) · [Download everything](15-jardim-de-areia.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Sand Garden](../../docs/img/skins/telas/15-jardim-de-areia.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=15&lang=en). On the camera, set `TEMA` to `15` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| white | 230 g |
| sage green | 230 g |
| graphite | 40 g |
| copper | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | white | Camera front, Printer module, SD card frame, Flash port frame, Printer port frame, USB-C frame, Clip × 3 |
| [mesa2-branco.3mf](mesa2-branco.3mf) | white | Lens panel, Shutter button frame, Clip |
| [mesa3-salvia.3mf](mesa3-salvia.3mf) | sage green | Camera back, Printer module cover |
| [mesa4-salvia.3mf](mesa4-salvia.3mf) | sage green | Lens bezel, Flash module, Flash cover |
| [mesa5-grafite.3mf](mesa5-grafite.3mf) | graphite | Printer frame, Encoder dial, Middle lens ring |
| [mesa6-cobre.3mf](mesa6-cobre.3mf) | copper | Printer latch, Shutter button, Ornament 1 |
| [mesa7-branco.3mf](mesa7-branco.3mf) | white | Connector foot |
| [mesa8-branco.3mf](mesa8-branco.3mf) | white | Flash window |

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
2. Glue each ornament into the recess with its shape. Some come off the bed as several small pieces.
3. Glue the white window into the flash front.
4. Check which way each magnet faces before gluing: the pairs must pull together.
5. Hold the screen and the encoder with the four clips.
6. Follow the [3D step by step](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en) for the board, the wires and the closing order.
7. In the code, set `TELA_GRANDE` to `1` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Memory card

It goes straight down through the slot in the top. If the flash is in the way, take the flash off first.
