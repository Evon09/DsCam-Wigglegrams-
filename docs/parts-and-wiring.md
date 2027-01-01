**English** · [Português](projeto.md)

# DSi-style camera with wigglegrams

One ESP32-S3, five VGA cameras (640 × 480, like the DSi), a screen, an encoder, a shutter button and two optional modules: a flash on top and a thermal printer below. The cameras take their photos one after another.

It has not been built or tested yet.

**Interactive page:** open the [circuit](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en). It shows the compact board and the camera being built in 3D, step by step, with every wire and hole and the parts list.

**Camera screen:** [try it here](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=en): menu, camera, album and printing. The drawing code is in [tela.js](tela.js), at 160 × 128 pixels, using only simple shapes. There is a [test sketch](../codigo) for each build step. The final firmware, with these menus, is not written yet.

## Parts

**Expect about €110 for the current camera**, with shipping and import fees, without the printer, flash, memory card, power bank and filament. The table below is only an early estimate, part by part and without shipping. For newer prices, pack sizes and shop links (TME prices still need checking), see the [shopping list](compras-dsicam.xlsx) (Excel, in Portuguese).

| Part | Qty | Approx. € |
|---|---|---|
| OV7670 **without FIFO**, 18 pins (5 and one spare) | 6 | 12 |
| ESP32-S3 **N16R8**, 44-pin board | 1 | 12 |
| MCP23017, DIP-28 | 1 | 2 |
| KY-040 encoder | 1 | 2 |
| Button, resistors, 1N5817 diode, 1000 µF and 100 nF capacitors, connectors, jumper cables, perfboard | | 7 |
| Printer dock: 6-pin headers, male and female, and four 10 × 3 mm magnets | | 2 |
| Flash, optional: 5 V, 3 W white LED module with 3 pins, 4 magnets of 10 × 3 mm | | 3 |
| 2.8" ILI9341 TFT screen (240 × 320), 86 × 50 mm MSP2807 module with SD card reader: [Eckstein](https://eckstein-shop.de/28inch-TFT-Touchscreen-Display-Modul-ILI9341-240x320-mit-SPI-Schnittstelle-EN) | 1 | 10 |
| **Total** | | **50** |

Not included: QR701 TTL 58 mm thermal printer (about €24), 57 × 30 mm thermal paper and a 5 V / 3 A power bank. In this table, only the camera (€2) and screen prices are real, the others are estimates. Shipping the screen to Portugal starts at about €8. Check the size before buying another one: some 2.8" screens are 81 × 51 mm and do not fit.

## 3D-printed case

The style is technozen, like an early-2000s handheld. The body is a smooth pebble made of a few large curves. The front is white and the back is see-through blue plastic that shows the board.

The modules continue those curves:

- **Flash:** two flaps lie on the curve of the top. Four magnets hold it and an oval key lines it up. The light goes through a thin window in the white wall itself.
- **Printer:** its top follows the curve of the camera's bottom, and the ends rise to hug the corners. It docks from below with a click.

The openings have their own trims:

- **Card, USB-C and flash:** each has an oval white trim, printed separately and glued on from outside. The card one is a closed well with the slot at the bottom, so you don't see inside the camera.
- **Shutter button:** a slanted white ring that follows the curve of the top. Glue the ring before fitting the button.
- **Middle lens:** a lime green ring glued to the panel, like in the screen's opening animation. Glue it before fitting the cameras, because the fumes fog the lenses.
- **Few screws:** 15 in total. The covers have hooks on one side and screws on the other, and the inner parts use pegs.
- **Printer dock:** an oval trim like the others, with a 6-hole connector inside, under the middle lens.
- Try the trims with the real parts before gluing: the position of the card reader and the size of the USB-C board are estimates.

Each part uses a single color, for printers without multicolor. None needs supports.

Before the whole case, print the [fit test](../3d/teste-de-encaixe/README.md): a single plate, about 70 g.

| Plate | Filament | Parts |
|---|---|---|
| 1 | glossy white | camera front, printer module, USB-C trim, connector foot and clips |
| 2 | glossy white | flash, dial, lens panel, and trims for the card, button, flash and dock |
| 3 | transparent aqua | camera back and module cover |
| 4 | transparent aqua | lens ring, printer bezel and flash cover |
| 5 | lime green | shutter button, printer latch and middle lens ring |

Without the printer, delete the module parts from the plate before printing. Or print only the parts you want, one by one, from [3d/stl](../3d/stl). File names are in Portuguese.

- Transparent parts: 100% infill (a must for the two covers, because of their hooks), 0.2 mm layers, slow and about 10 °C hotter. They come out translucent, not like glass. Test with a 2.4 mm square first.
- If light leaks in sideways in your photos, print the lens ring in white.
- Printing the front on clean glass makes the white glossier.

The Ender 3 files are in [../3d](../3d). To spin the camera and look inside, open the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en). The 3D step-by-step build is in [Circuit and assembly](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en), and the model files are in [versoes/13-tela-maior/modelo-3d](../versoes/13-tela-maior/modelo-3d). Measure your parts before printing.

## Wiring

![Wiring](wiring.svg)

| Cameras (shared wires) | GPIO | Screen and card | GPIO | Other | GPIO |
|---|---|---|---|---|---|
| D0, D1, D2, D3 | 4, 5, 6, 7 | SCK and SD_SCK | 12 | Encoder CLK | 47 |
| D4, D5, D6, D7 | 15, 16, 17, 18 | SDA and SD_MOSI | 11 | Encoder DT | 21 |
| XCLK | 1 | SD_MISO | 13 | Printer RXD | 8 |
| PCLK | 2 | CS | 10 | Printer TXD | 3 |
| VSYNC, HREF | 42, 41 | A0 (this is DC) | 14 | Flash, signal | 38 |
| SDA, SCL | 40, 39 | SD_CS | 9 | | |

On the screen, VCC and LED go to 3V3, and RESET goes to pin 1 of the MCP23017. **The screen's SDA pin is SPI data (GPIO11), not the cameras' SDA (GPIO40).**

The MCP23017 handles everything slow: it turns each camera on and off (pins 21 to 25, CAM1 to CAM5), reads the shutter button and the encoder press, and resets the screen. It uses the same SDA and SCL wires as the cameras.

## Printer dock

The wires connect by themselves when the module docks: 6 pins on the module go into 6 holes in the camera.

| J1 | Connects to |
|---|---|
| 1 and 2: VH, 5 V | USB input, AWG 22 wire |
| 3 and 4: GND | USB input, AWG 22 wire |
| 5: printer RX | GPIO 8 |
| 6: printer TX | GPIO 3, through 1 kΩ |

Pin 1 is on the screen side.

- **To attach:** with the camera off, bring the module up from below and push until it clicks. Two pairs of magnets pull the front in and two teeth hold the back.
- **To remove:** hold the module, push the green key toward the arrow and pull straight down.
- **Two pins for each side of the power**, to share the printer's current.
- **Check with a multimeter before the first docking.** Reversed polarity destroys the printer.
- The magnets follow the same rule as the flash ones: on each part, one north and one south.

**Printer: QR701, TTL version** (GOOJPRT QR701 TTL or JP-QR701-TTL), 5 to 9 V. The panel is 111 × 65 mm, which is the size used in the case.

- **Don't buy the RS232 version.** Its signal can reach about 12 V and will kill the ESP. The two look identical.
- **Measure before connecting it to the ESP:** with the printer alone on 5 V, the idle TXD should read close to 3.3 V against GND. If it reads 5 V or negative, don't connect it.
- **Its cable has 5 wires**, usually GND, RX, TX, DTR and VH. Check the label. They are spliced to the wires of the connector foot, and DTR stays loose and insulated.
- **Paper:** 57 × 30 mm thermal roll. 57 × 35 also fits according to the datasheet. 57 × 40 doesn't, because the limit is 39 mm.
- The printer's power comes straight from the USB input, through thick wire. **Never from the ESP's 5V pin.**

## Flash (optional)

| J3, on top of the camera (3 pins, jumper cable) | Comes from |
|---|---|
| 1: S, signal | GPIO 38, with 4.7 kΩ to GND |
| 2: 5 V, in the middle | USB input |
| 3: GND | USB input |

- **Part:** 3 W, 5 V white LED module with 3 pins (S, + and G) and a board of about 30 × 23 mm. Measure before buying: the holder has 30.6 mm between its stops, and some modules are 35 or 40 mm, like the Keyestudio KS0010, and do not fit.
- The 4.7 kΩ resistor keeps the flash off while the camera starts, or if the ESP restarts in the middle of a photo.
- **Light it only during the photo, 5 seconds at most.** The LED gets hot and PLA softens.
- **Don't light it while printing.** Both together can trip the power bank.
- It is a close-range light, around 1 meter. But wigglegrams should look best from 2 to 5 meters, so start with daylight. Both distances are estimates: nothing has been tested.
- Magnets: in each part, one with north facing up and the other with south, so the flash only fits the right way round. Check the position before gluing.
- A xenon flash won't work: the OV7670 reads the image line by line, and xenon uses high voltage.

## Watch out for

- Put the ESP near the middle. On the compact board it sits behind cameras 2 and 3. That way no camera wire goes much over 10 cm, even with all five side by side. Start with XCLK at 10 MHz.
- The encoder goes on 3.3 V, not 5 V.
- The 4.7 kΩ resistor on each PWDN makes the cameras start switched off. Without it, all five turn on together and fight over the wires.
- Buy all the cameras from the same seller, so their colors match. The code also copies the brightness and colors of the middle camera to the others.
- **Distance:** the lenses sit 3.6 cm apart, twice as far as in old wigglegram cameras. Up close, the wiggle gets too strong. Start with people about 2 meters away or more.
- **2.8" screen:** join the two points marked J1 on its back with a drop of solder. It runs on 3.3 V, and without this the screen and card get a low voltage. After that, never connect 5 V to it.
- **Measure the ESP32:** its two rows of pins must be 25.4 mm apart. Some similar boards have 22.9 mm, and those don't fit this perfboard.

## Compact board

For case 13, the one with the bigger screen, and the 13 classic-body skins. It measures 17.5 × 3.8 cm (69 × 15 holes), against 18.2 × 6.2 cm for the other one. The ESP32, the cameras and all the modules plug into connectors. The pins are the same, so the program is too.

Changes from the circuit review, which also apply to the larger board:

- **One A09-472J network** instead of eight loose 4.7 kΩ resistors: PWDN of the five cameras, SDA, SCL and SD_CS. SD_CS had no resistor before.
- **47 Ω on XCLK**, near the ESP, so the signal reaches the cameras clean.
- **The flash signal comes from GPIO 38**, no longer from the MCP23017. If the ESP restarts, the flash turns itself off.
- **100 µF between 3V3 and GND**, near CAM 1, away from the MCP23017.
- If your cameras already have resistors on SDA and SCL, all five together load the signal. If the MCP23017 doesn't answer, remove them from four cameras.

The step-by-step is in [camera.html](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en). It has not been built or powered yet.

## Build order

1. **One camera, screen, encoder and button.** It already takes photos, saves to the card and does overlay.
2. **Second camera.** Tests the switching. The [OmniVision guide](https://www.fdi.ucm.es/profesor/mendias/das/docs/OV7670app.pdf) says the camera releases every image wire when it sleeps, and test 7 confirms it on yours. This is also where you measure the time between photos (I expect 0.7 to 1.5 s for all five, in fast mode).
3. **The other three cameras and the GIF.**
4. **Printer.**
5. **Flash**, if you want it.
6. **3D-printed case.** Each module is about 35 × 34 mm, so the five take up about 18 cm, with 14 cm between the outermost lenses.

## Sources

- [OV7670 datasheet](https://www.fdi.ucm.es/profesor/mendias/das/docs/OV7670_2006.pdf)
- [Module dimensions](https://botland.com.pl/en/camera-to-arduino-and-raspberry-pi/4935-camera-module-ov7670-b-03mpx-640x480px-30fps-waveshare-9828.html)
- [JP-QR701-TTL specs](https://rdiot.tistory.com/147)
- [CSN-A2 manual](https://cdn-shop.adafruit.com/datasheets/CSN-A2%20User%20Manual.pdf)
- [3 W LED module, for the current only: this one is 35 mm and does not fit](https://wiltronics.com.au/product/9245/arduino-compatible-high-power-white-led-module)
- [Another 3 W LED module, with the signal explained](https://www.bitsandparts.nl/en/led-board-high-power-white-5v-3w-p1091600)
- The first version, bigger and more expensive, is in [antigo/hardware.md](antigo/hardware.md), in Portuguese
