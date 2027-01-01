**English** · [Português](README.pt.md)

# Neon

**Vaporwave** · classic body

Grid floor, columns, a palm tree and a striped sun for a flash.

![Neon](../../docs/img/skins/18-neon.png)

[Spin in 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=18&lang=en) · [Download everything](18-neon.zip) · [See every skin](../README.md)

> [!WARNING]
> Nobody has printed this skin yet. Print one clip, the dial and the front first, and try the parts in them. Have someone qualified check the design before using it.

## Screen

![Start-up and menu of the theme Neon](../../docs/img/skins/telas/18-neon.png)

This skin has its own screen theme. [Try it in your browser](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=18&lang=en). On the camera, set `TEMA` to `18` in [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): for now you get its colours, on the start-up screen and footer of test 12.

## Filament

| Colour | Up to |
|---|---|
| turquoise | 170 g |
| lilac | 130 g |
| light pink | 90 g |
| purple | 70 g |
| light orange | 30 g |
| pink | 30 g |
| navy | 20 g |
| white | 10 g |
| yellow | 10 g |

The weight is for 100% infill, so less infill uses less. Swap any colour you like: each file is a single colour.

## Print plates

| File | Colour | Parts |
|---|---|---|
| [mesa1-rosa-claro.3mf](mesa1-rosa-claro.3mf) | light pink | Camera front, Ornament 5, Clip × 4 |
| [mesa2-roxo.3mf](mesa2-roxo.3mf) | purple | Printer frame, Lens bezel |
| [mesa3-azul-escuro.3mf](mesa3-azul-escuro.3mf) | navy | Ornament 3, Ornament 1, Lens panel |
| [mesa4-amarelo.3mf](mesa4-amarelo.3mf) | yellow | Ornament 4, Middle lens ring |
| [mesa5-turquesa.3mf](mesa5-turquesa.3mf) | turquoise | Camera back, Printer module cover, Shutter button |
| [mesa6-rosa.3mf](mesa6-rosa.3mf) | pink | Printer latch, Flash cover, Encoder dial |
| [mesa7-branco.3mf](mesa7-branco.3mf) | white | Ornament 2, Shutter button frame, SD card frame, Flash port frame, Printer port frame, USB-C frame |
| [mesa8-lilas.3mf](mesa8-lilas.3mf) | lilac | Printer module |
| [mesa9-branco.3mf](mesa9-branco.3mf) | white | Connector foot |
| [mesa10-laranja-claro.3mf](mesa10-laranja-claro.3mf) | light orange | Flash module |
| [mesa11-branco.3mf](mesa11-branco.3mf) | white | Flash window |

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
