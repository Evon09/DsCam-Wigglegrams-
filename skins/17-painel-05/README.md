**English** · [Português](README.pt.md)

# Panel 05

**Sci-fi** · classic body

Straight starship corners, panel lines and a big 05 on the back.

![Panel 05](../../docs/img/skins/17-painel-05.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=17&lang=en) · [Download everything](17-painel-05.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Panel 05](../../docs/img/skins/telas/17-painel-05.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=17&lang=en). On the camera, set `TEMA` to `17` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| white | 230 g |
| graphite | 190 g |
| black | 70 g |
| grey | 30 g |
| orange | 20 g |
| cyan | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | white | Camera front |
| [mesa2-branco.3mf](mesa2-branco.3mf) | white | Printer module, Ornament 4, Clip × 4 |
| [mesa3-preto.3mf](mesa3-preto.3mf) | black | Printer frame, Lens bezel |
| [mesa4-grafite.3mf](mesa4-grafite.3mf) | graphite | Lens panel |
| [mesa5-ciano.3mf](mesa5-ciano.3mf) | cyan | Middle lens ring, Ornament 3 |
| [mesa6-grafite.3mf](mesa6-grafite.3mf) | graphite | Camera back |
| [mesa7-grafite.3mf](mesa7-grafite.3mf) | graphite | Printer module cover, Flash cover |
| [mesa8-laranja.3mf](mesa8-laranja.3mf) | orange | Printer latch, Ornament 5, Encoder dial, Shutter button frame, Shutter button, SD card frame, Ornament 7, Flash port frame, Printer port frame, Ornament 1, USB-C frame, Ornament 6 |
| [mesa9-branco.3mf](mesa9-branco.3mf) | white | Connector foot |
| [mesa10-cinza.3mf](mesa10-cinza.3mf) | grey | Ornament 2, Flash module |
| [mesa11-branco.3mf](mesa11-branco.3mf) | white | Flash window |

Made for a standard Ender 3 (220 × 220 mm), without supports. The largest part is 215 mm. That nearly fills the bed, so leave the brim off. Use 100% infill for the camera back and the printer module cover: their hooks must be solid.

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
