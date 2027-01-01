**English** · [Português](README.pt.md)

# Test sketches

One sketch for each build step, from the bare ESP32 to the complete camera. Connect one thing, upload its test, and move on only when it works. The result shows on the camera's screen and in the serial monitor.

> [!WARNING]
> They all compile, but nobody has run them on a real board yet. If something doesn't match the table, open an [issue](https://github.com/Evon09/DsCam-Wigglegrams-/issues).

The comments and messages are in Portuguese. This page has everything you need to follow along in English.

## Set up the Arduino IDE

1. Download this repository with **Code > Download ZIP** and unzip it.
2. In **File > Preferences > Sketchbook location**, choose the `codigo` folder. Write down the old path so you can go back later. This is how it finds the tests and the `dsiCam` library.
3. In **Tools > Board > Boards Manager**, search for `esp32` and install the one by **Espressif Systems**, version 4.0.0. It is large and takes a while.
4. In **Tools > Manage Libraries**, install **Adafruit ST7735 and ST7789 Library** and accept its dependencies. If you have the 2.8" screen (version 13 or any [skin](../skins)), also install **Adafruit ILI9341** and set `TELA_GRANDE` to `1` in [ajustes.h](libraries/dsiCam/src/ajustes.h).
5. Connect the ESP32 through its **UART** port and choose under **Tools**:

| Option | Value |
|---|---|
| Board | ESP32S3 Dev Module |
| USB CDC On Boot | Disabled |
| Flash Size | 16MB (128Mb) |
| Partition Scheme | 16M Flash (3MB APP/9.9MB FATFS) |
| PSRAM | OPI PSRAM |

Open the test from **File > Sketchbook**, click **Upload** and open the **Serial Monitor** at **115200**. If it won't upload, hold BOOT, press RST and release both.

> [!IMPORTANT]
> Keep the power bank off while the computer cable is plugged into the ESP.

## The tests

| Test | What to connect | What should happen | If it goes wrong |
|---|---|---|---|
| [01-esp](01-esp/01-esp.ino) | Just the ESP32 | The LED changes color, and the monitor shows 8 MB of PSRAM | Set PSRAM to "OPI PSRAM". LED dark but the text is right: carry on, some boards lack a solder bridge |
| [02-tela](02-tela/02-tela.ino) | The screen, with RESET on 3V3 | Red, green, blue, white and a complete yellow frame | White screen: A0, CS and RESET. Swapped colors: `TELA_TIPO` |
| [03-cartao](03-cartao/03-cartao.ino) | The card side | "Leu igual" (read back the same) | Card in FAT32, up to 32 GB. Shorter wires, or lower `CARTAO_MHZ` |
| [04-expansor](04-expansor/04-expansor.ino) | The MCP23017. The screen's RESET moves to its pin 1 | "Respondeu no 0x20" (answered at 0x20) | SDA and SCL swapped, 4.7 kΩ resistors, A0 A1 A2 to GND |
| [05-encoder-e-botao](05-encoder-e-botao/05-encoder-e-botao.ino) | Encoder and button | Each click changes 1, each press counts 1 | `ENC_PASSOS` and `ENC_INVERTE` |
| [06-uma-camera](06-uma-camera/06-uma-camera.ino) | CAM 3 | Live image. The button saves, and the encoder shows color bars | The screen says which wire is stuck. Blurry: turn the lens |
| [07-duas-cameras](07-duas-cameras/07-duas-cameras.ino) | CAM 2 | 100 switches without a failure, two clean images and clean color bars | Stop here: a sleeping camera is disturbing the other one, or the signal is weak. Try `CAM_FORCA` at 3 |
| [08-cinco-cameras](08-cinco-cameras/08-cinco-cameras.ino) | CAM 1, 4 and 5 | The button takes five photos, and they wiggle on the screen. Pressing the encoder zooms into the center: **set the focus here**, at about 2 meters | The PWDN of the camera shown in red |
| [09-energia](09-energia/09-energia.ino) | USB-C input, capacitor and diode, on the power bank | 10 minutes without restarting | Weak cable or power bank, thin wire, capacitor |
| [10-impressora](10-impressora/10-impressora.ino) | Printer, on the power bank | The encoder prints text, the button prints the photo | Garbage on paper: `IMP_BAUD`. Restarts: weak power bank |
| [11-flash](11-flash/11-flash.ino) | Flash, on the power bank. The signal goes to GPIO 38 | Half a second of light per press | Dim: the module wants 5 V on S, use a transistor |
| [12-camera-completa](12-camera-completa/12-camera-completa.ino) | Everything | You can already shoot, save and print | Go back to the test of the part that failed |

Before docking the printer and the flash, take these multimeter readings:

- **Printer, powered by itself from 5 V:** its idle TX must read about 3.3 V against GND. 5 V or a negative voltage destroys the ESP32.
- **Camera on, nothing docked:** 5 V in J1 holes 1 and 2 against holes 3 and 4. On the flash connector, 5 V in the middle and 0 V on pin 1.

Test 7 answers the project's biggest question: whether the OV7670 releases the image wires when it sleeps. The maker's guide says so, but yours still have to prove it. Run it before connecting the other three.

## Settings

Everything that can vary from one part to another is in [ajustes.h](libraries/dsiCam/src/ajustes.h): screen colors, theme, encoder step, camera and printer speed. Change it once and every test uses it.

The cameras start slow, up to 6 frames per second, so the five photos take a few seconds. Once test 7 passes, set `CAM_RAPIDA` to 1 and run it again. If it stays clean, keep it.

## Alignment and 3 lenses

The cameras are never perfectly parallel. So tests 8 and 12 slide each photo until its center matches the middle camera's: **keep the subject in the center of the picture**. The leftover edges are cropped. Aligned photos are saved as `W0001-1.BMP` and so on, and the originals as `O0001-1.BMP`. A blank wall or a dark photo can't be aligned.

In test 12, turning the encoder picks 5 lenses (subject 2 meters away or more), 3 lenses (closer, and faster) or a single photo. To turn alignment off, set `ALINHA` to 0.

Alignment was only tested on a computer, with simulated images and one real wigglegram. It still has to be tried on the board.

## What is missing

Test 12 is simple on purpose. The GIF, the album and the menus from the [interactive screen](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?lang=en) are left for the final firmware.
