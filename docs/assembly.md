**English** · [Português](montagem.md)

# Assembly

> [!WARNING]
> This project has not been built or tested yet. Take it slowly, check every measurement and ask someone who knows electronics to look at the circuit before powering it.

The same connections are shown wire by wire in the [interactive circuit](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en). To see where each part goes, use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en).

## What to buy

Prices are in [parts-and-wiring.md](parts-and-wiring.md#parts).

| Qty | Item | Notes |
|---|---|---|
| 1 | ESP32-S3 N16R8 board, 44 pins | 63 × 28 mm |
| 6 | OV7670 module **without FIFO**, 18 pins | 5 and one spare, all from the same seller |
| 1 | MCP23017 DIP-28 and a narrow 28-pin socket | |
| 1 | 1.8" ST7735 TFT screen, 128 × 160, with SD reader | 58 × 34 mm |
| 1 | SD card, or microSD with adapter | |
| 1 | KY-040 encoder, 6 mm D shaft | |
| 1 | 12 × 12 × 7 mm tactile switch, 4 pins | shutter button |
| 1 | Female USB-C board with 5.1 kΩ resistors, 14 × 14 mm | 5 V input |
| 5 | 2 × 9 female header | one per camera |
| 2 | 1 × 22 female header | for the ESP32 |
| 1 | 1000 µF, 10 V electrolytic capacitor, 10 × 16 mm | |
| 1 | 3-pin male header, 90 degrees | J1, printer data |
| 1 | 2-pin side-entry JST-XH board connector | J2, printer power |
| 1 | **Flash:** white LED module, 3 W, 5 V, 3 pins | about 30 × 23 mm |
| 4 | **Flash:** neodymium magnet, 10 × 3 mm disc | |
| 1 | **Flash:** 3-pin male header, straight | |
| 1 | **Printer:** QR701, **TTL** version, with 5-wire cable | never the RS232 one |
| 1 | **Printer:** 57 × 30 mm thermal roll | 57 × 40 doesn't fit |
| 1 | USB-C cable and 5 V / 3 A power bank | stay outside the camera |
| 18 | M3 × 8 mm screw | screen, encoder, lens ring, board and printer bezel |
| 4 | M3 × 30 mm countersunk screw | close the camera |
| 4 | M3 × 16 mm countersunk screw | close the printer module |
| 2 | M3 × 12 mm countersunk screw | close the flash |
| 1 | 1/4" nut | tripod thread, in the camera |
| 1 | 1/4" × 1/2" hex bolt | holds the printer module |
|  | Double-sided perfboard, 10 × 22 cm | Plated holes on both sides, 2.54 mm pitch. Single-sided won't work here. |
| 7 | 4.7 kΩ resistor, 1/4 W |  |
| 1 | 1 kΩ resistor, 1/4 W |  |
| 1 | 1N5817 diode |  |
| 1 | 100 nF ceramic capacitor (104) |  |
|  | Thin flexible wire, AWG 28 to 30, several colors | About 10 m |
|  | AWG 22 wire, red and black | 0.5 m of each, for the 5 V |
| 14 | Male-female jumper cable, 20 cm | 8 for the screen, 3 for the printer data (J1) and 3 for the flash connector (J3). A strip of 40 is more than enough. |
| 1 | 2-pin female JST-XH cable, 20 cm, AWG 22 | Already crimped. Only for the printer power (J2): jumper cable is too thin for it. |
|  | Thin heat-shrink tubing or electrical tape | For the splices in the printer cable. |
|  | Thin solder with flux, 0.6 to 0.8 mm |  |
| 1 | Hot glue stick |  |
| 1 | Super glue | One drop at each end of the four trims: button, card, USB-C and flash. |

**Filament:** about 250 g of white, 170 g of transparent aqua and a tiny bit of lime green, plus waste.

**Tools:** 3D printer, Phillips screwdriver for M3, soldering iron, flush cutters, multimeter, ruler and square, hacksaw, drill and 3.5 mm bit, hot glue gun, mask and goggles.

## Before you start

### Measure your parts before printing

- Camera: 34 mm board. The lens is 20 mm tall, 14.7 mm from the middle of the pins.
- Screen: 58 mm × 34 mm board.
- Printer: 111 mm × 65 mm panel, with 4 mm on the long edge.
- ESP32: 63 mm × 28 mm.
- If yours is different, change the measurement in the model first.

### Print the small parts first

- Start with the dial, the button and the 6 clips.
- Try the dial on the encoder shaft and an M3 screw in a clip.
- If they fit well, print the large parts.

### Make the blue parts nice and clear

- Use 100% infill and 0.28 mm layers.
- Print slowly and about 10 °C hotter than usual.
- They come out translucent, like jelly, not like glass.
- Test with a 2.4 mm thick square first.

### Cut and drill the perfboard

- Cut it to 18.2 × 6.2 cm. Wear a mask and goggles: the board dust is harmful.
- Mark the four holes near the bottom edge.
- Drill with a 3.5 mm bit, with wood underneath.

## Board

### 1. Solder the two ESP32 headers

- They go on the back of the board.
- The lower one goes on the first free row below the camera pins.
- The upper one sits 10 holes above it.
- Keep the ESP32 plugged into them while you solder, so they stay straight.

### 2. Solder the five camera headers

- They go on the front of the board, with CAM 3 in the center.
- Count 14 holes from the center of one to the center of the next.
- Solder one pin, check that it is straight, then solder the rest.

### 3. Solder the rest on the back

- MCP23017 socket, without the chip for now.
- Capacitor lying down: the light stripe is GND.
- J1: 3 pins at 90 degrees, with the tips pointing down.
- J2: white 2-pin connector, with its opening pointing down.

### 4. Connect 3V3 and GND

- ESP 3V3: pins 1 and 17 of all five cameras, 9 and 18 of the MCP.
- ESP GND: pin 2 of the cameras, 10, 15, 16 and 17 of the MCP.
- 100 nF between pins 9 and 10 of the MCP.
- Follow the names printed on your camera. Seen from the back, the order is mirrored.

### 5. Connect the 12 image wires

- D0 to D3: GPIO 4, 5, 6, 7 to pins 16, 15, 14, 13.
- D4 to D7: GPIO 15, 16, 17, 18 to pins 12, 11, 10, 9.
- XCLK: GPIO 1 to 8. PCLK: GPIO 2 to 7.
- VSYNC: GPIO 42 to 5. HREF: GPIO 41 to 6.
- Each wire runs through all five cameras.

### 6. Connect SDA and SCL

- SDA: GPIO 40 to pin 4 of the cameras and 13 of the MCP.
- SCL: GPIO 39 to pin 3 of the cameras and 12 of the MCP.
- One 4.7 kΩ resistor from each wire to 3V3.

### 7. Connect the PWDN of each camera

- Pins 21, 22, 23, 24 and 25 of the MCP, in order from CAM 1 to CAM 5.
- They go to pin 18 of each camera, with a separate wire for each.
- One 4.7 kΩ resistor from each wire to 3V3.

### 8. Connect the printer connectors

- J2: pin 1 to 5 V, pin 2 to GND, with thick wire.
- Pin 1 of J1 is the one farthest from J2.
- J1: pin 1 to GPIO 3, through the 1 kΩ resistor.
- Pin 2 to GPIO 8, pin 3 to GND.
- Capacitor between 5 V and GND.

### 9. Connect 5 V to the ESP32

- Thick wire from the USB-C input to 5 V and GND on the board.
- From 5 V to the ESP's 5V pin, go through the 1N5817 diode.
- The band on the diode faces the ESP.

### 10. Connect the screen

- The female end of the jumper cable goes on the 8 pins. The male end is soldered to the board.
- VCC and LED to 3V3, GND to GND.
- SCK: GPIO 12. SDA: GPIO 11. A0: GPIO 14. CS: GPIO 10. RESET: pin 1 of the MCP.
- Solder thin wires to the 4 card holes.
- SD_SCK: 12. SD_MOSI: 11. SD_MISO: 13. SD_CS: 9.

### 11. Solder the encoder and button wires

- Encoder: CLK to GPIO 47, DT to GPIO 21, SW to pin 3 of the MCP.
- The encoder's + goes to 3V3, never to 5 V.
- Button: one side to pin 2 of the MCP, the other to GND.
- Use two diagonal pins on the switch.

### 12. Look for shorts before powering up

- Everything off, with no ESP, chip or cameras fitted.
- Multimeter on beep: 5 V to GND and 3V3 to GND must not beep.
- Check every wire on the list from end to end.

## Tests

### 13. Test with one camera

- Fit the MCP23017 chip, the ESP32 and only CAM 3.
- Program it through the ESP's USB port. The camera firmware still has to be written.
- Test the PSRAM, screen, card, encoder, button and image.
- While programming through the ESP, keep the power bank off.

### 14. Test with two cameras

- Fit CAM 2 and switch between the two many times.
- Clean image on both: carry on.
- Streaks or glitches: stop here, before closing the case.

### 15. Fit the other three cameras

- Take a sequence with all five.
- Remove the film from the lenses.

## Camera

### 16. Fit the lens ring and panel

- Put the ring on the front and the panel inside it.
- Four M3 × 8 mm screws, from inside, pull the two together.
- Tighten only until they touch: the thread is in the plastic.

### 17. Mount the board in the front

- The lenses go into the five holes of the ring.
- Check from outside that they are centered.
- Four M3 × 8 mm screws along the bottom edge.

### 18. Prepare the flash mount

- Glue the two magnets inside the top, one with its north side up and the other with its south.
- If you can't tell which is which, that's fine: one should pull and the other push a third magnet.
- Pass the wires of the 3-jumper female housing through the oval hole, from top to bottom.
- It sits in the block at the top, with its opening facing up. Glue it.
- Cut the other ends and solder them to the board: pin 4 of the MCP, 5 V in the middle, and GND.
- With 5 V in the middle, a reversed flash damages nothing.

### 19. Put the 1/4 nut in the back

- It drops into the hexagonal pocket in the floor.
- A dab of hot glue holds it, without getting into the thread.

### 20. Fit the shutter button

- Put the round trim in the hole, from outside.
- Try the button from inside: turn the trim until the button slides without rubbing.
- Glue only the trim, with two small drops, and let it dry.
- Put the button in from inside and slide the switch underneath until it passes the ridge.
- Press it a few times: it should click.

### 21. Mount the screen

- Glass facing out, with the card opening facing up.
- Four clips, with M3 × 8 mm screws.

### 22. Glue the card and flash trims

- The short one goes in the flash hole, around the black housing.
- The long one goes in the card hole, with the slot on the screen side.
- Put a card in before gluing: it has to go down into the reader.
- One drop of super glue at each end, with the window open.

### 23. Mount the encoder

- The shaft comes out through the round hole.
- Two clips, with M3 × 8 mm screws.

### 24. Fit the USB-C input

- It goes on the shelf, with its opening facing the hole in the side.
- Put the trim on from outside: it centers the input.
- Try a cable, which has to go all the way in.
- Fix the board with hot glue and the trim with super glue.

### 25. Close the camera

- Bend the wires away from the lenses, the screw posts and the edge.
- Test everything once more with the case held together.
- Four M3 × 30 mm countersunk screws.
- Once closed, the ESP's USB port stays inside.

### 26. Fit the dial and the card

- Line up the flat side of the shaft and push the dial on.
- It should press and click.
- The card goes down through the slot in the trim. If it gets stuck, turn it around: don't force it.

## Flash (optional)

### 27. Fit the flash pins and magnets

- Solder three 8 cm wires to the short side of the pins: S, 5 V in the middle, and GND.
- The pins go down through the oval foot. Put hot glue around them.
- Let the magnets stick to the ones in the camera, with the plastic in between, and mark the side facing up.
- Glue each one into its hole with that same side up.

### 28. Fit the LED and close the flash

- Solder the wires to S, + and G on the LED board. Read the names on yours.
- The LED faces the thin window. A dab of hot glue at each corner.
- Two M3 × 12 mm countersunk screws close the cover.

### 29. Attach the flash to the camera

- It snaps on by itself. To remove it, pull up.
- In the firmware, keep it on only while taking the photo, about 5 seconds at most.
- If left on, the LED gets hot and softens the PLA.
- Don't light the flash while printing: both together draw too much current.

## Printer module (optional)

### 30. Fit the module's thumbwheel

- Fit the bolt head into the wheel.
- Put the wheel in before the printer: it won't go in afterward.
- The bolt comes up through the top hole.

### 31. Check the printer signal

- Check the label or manual for the order of the 5 wires and whether it takes 5 V.
- On the QR701 they are usually GND, RX, TX, DTR and VH.
- Power it alone from 5 V and measure the idle TX against GND.
- Close to +3.3 V: carry on.
- +5 V or negative: don't connect it to the ESP. Negative means the RS232 version, the wrong one.

### 32. Prepare the printer cable

- Cut the loose end of the 5-wire cable.
- Splice TX, RX and GND to the male end of 3 jumpers.
- VH goes to the red wire of the J2 cable. GND also goes to the black wire.
- DTR stays loose.
- Solder and insulate each splice, and the end of DTR too.

### 33. Mount the printer

- It goes in through the front of the module. Retract the gray latches at the ends.
- The blue bezel holds the long edges, with its opening on the hinge side.
- Four M3 × 8 mm screws, tightened from inside.
- Check that the paper door opens fully.

### 34. Plug in the printer cable

- The white 5-pin connector goes into the back of the printer.
- If it hits the cover, make the cover deeper in the model.
- Tuck the spare cable away from the wheel.
- Pass the jumpers and the J2 cable through the top window.

### 35. Close the module

- The wheel shows through the slot in the cover.
- Four M3 × 16 mm countersunk screws.

### 36. Connect the J1 and J2 cables

- With everything off, plug each one into its oval opening, under the camera.
- J1: the 3 jumpers. The arrow on the case marks pin 1.
- Pin 1 is the printer's TX, pin 2 its RX, pin 3 GND.
- Jumpers can go in either way round: check them and tape the 3 together.
- J2 is power, with 2 wires. Reversed polarity destroys the printer.

### 37. Join the camera and the module

- Guide the spare cable into the module.
- The two pins go into the holes.
- Turn the wheel until it is firm.
- Without the module, the same thread fits a tripod.
