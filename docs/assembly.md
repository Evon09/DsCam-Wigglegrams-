**English** · [Português](montagem.md)

# Assembly

> [!WARNING]
> This project has not been built or tested yet. Take it slowly, check every measurement and ask someone who knows electronics to look at the circuit before powering it.

> [!NOTE]
> This guide is for case 12, with the 1.8" screen and the 18.2 × 6.2 cm board. The print files for that case are in [versoes/12-menos-parafusos/3d](../versoes/12-menos-parafusos/3d). The current case, 13, with the 2.8" screen, and the 13 classic-body skins take a much smaller board, 17.5 × 3.8 cm, with everything on connectors: follow the [3D step-by-step](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=en). The pins are the same on both.

To see this board wire by wire, open the [old bench](https://evon09.github.io/DsCam-Wigglegrams-/docs/antigo/bancada.html?lang=en). To see where each part goes, use the [3D model](https://evon09.github.io/DsCam-Wigglegrams-/docs/modelo.html?lang=en).

## What to buy

Prices are in [parts-and-wiring.md](parts-and-wiring.md#parts).

| Qty | Item | Notes |
|---|---|---|
| 1 | ESP32-S3 N16R8 board, 44 pins | 63 × 28 mm, with 25.4 mm between the two rows of pins |
| 6 | OV7670 module **without FIFO**, 18 pins | 5 and one spare, all from the same seller |
| 1 | MCP23017 DIP-28 and a narrow 28-pin socket | |
| 1 | 1.8" ST7735 TFT screen, 128 × 160, with SD reader | 58 × 34 mm, case 12 only. Case 13 and the skins use the 2.8" ILI9341, 86 × 50 mm |
| 1 | SD card, or microSD with adapter | |
| 1 | KY-040 encoder, 6 mm D shaft | |
| 1 | 12 × 12 × 7 mm tactile switch, 4 pins | shutter button |
| 1 | Female USB-C board with 5.1 kΩ resistors, 14 × 14 mm | 5 V input |
| 5 | 2 × 9 female header | one per camera |
| 2 | 1 × 22 female header | for the ESP32 |
| 1 | 1000 µF, 10 V electrolytic capacitor, 10 × 16 mm | |
| 1 | 1 × 6 female header, 8.5 mm tall | J1, printer dock |
| 1 | **Flash:** white LED module, 3 W, 5 V, 3 pins | 30 × 23 mm at most |
| 4 | **Flash:** neodymium magnet, 10 × 3 mm disc | |
| 1 | **Flash:** 3-pin male header, straight | |
| 1 | **Printer:** QR701, **TTL** version, with 5-wire cable | never the RS232 one |
| 1 | **Printer:** 6-pin male header, straight | 2.54 mm pitch, plugs into J1 |
| 4 | **Printer:** neodymium magnet, 10 × 3 mm disc | same as the flash ones |
| 1 | **Printer:** 57 × 30 mm thermal roll | 57 × 40 doesn't fit |
| 1 | USB-C cable and 5 V / 3 A power bank | stay outside the camera |
| 10 | M3 × 8 mm screw | screen, encoder, lens ring, board and printer bezel |
| 2 | M3 × 30 mm countersunk screw | close the camera at the bottom |
| 3 | M3 × 16 mm countersunk screw | 2 for the printer module and 1 for the flash |
| 1 | 1/4" nut | tripod thread, in the camera |
|  | Double-sided perfboard, 10 × 22 cm | Plated holes on both sides, 2.54 mm pitch. Single-sided won't work here. |
| 9 | 4.7 kΩ resistor, 1/4 W | 5 on the cameras, SDA, SCL, card and flash |
| 1 | 47 Ω resistor, 1/4 W | on XCLK |
| 1 | 100 µF, 10 V electrolytic capacitor | 3V3 to GND, near CAM 1 |
| 1 | 1 kΩ resistor, 1/4 W |  |
| 1 | 1N5817 diode |  |
| 1 | 100 nF ceramic capacitor (104) |  |
|  | Thin flexible wire, AWG 28 to 30, several colors | About 10 m |
|  | AWG 22 wire, red and black | 0.7 m of each, for the 5 V and the printer power |
| 11 | Male-female jumper cable, 20 cm | 8 for the screen and 3 for the flash connector (J3). A strip of 40 is more than enough. |
|  | Thin heat-shrink tubing or electrical tape | For the splices in the printer cable. |
|  | Thin solder with flux, 0.6 to 0.8 mm |  |
| 1 | Hot glue stick |  |
| 1 | Super glue | One drop at each end of the five trims (button, card, USB-C, flash and printer) and around the connector foot. |

**Filament:** about 250 g of white, 220 g of transparent aqua and a tiny bit of lime green, plus waste.

**Tools:** 3D printer, Phillips screwdriver for M3, soldering iron, flush cutters, multimeter, ruler and square, hacksaw, drill and 3.5 mm bit, hot glue gun, mask and goggles.

## Before you start

### Measure your parts before printing

- Camera: 34 mm board. The lens is 20 mm tall, 14.7 mm from the middle of the pins.
- Screen: 58 mm × 34 mm board.
- Printer: 111 mm × 65 mm panel, with 4 mm on the long edge.
- ESP32: 63 mm × 28 mm.
- If yours is different, change the measurement in the model first.

### Print the small parts first

- Start with the dial, the button and the 4 clips.
- Try the dial on the encoder shaft and an M3 screw in a clip.
- If they fit well, print the large parts.

### Make the blue parts nice and clear

- Use 100% infill and 0.2 mm layers. For the two covers, the camera back and the module cover, this is a must: their hooks have to be solid.
- Print slowly and about 10 °C hotter than usual.
- They come out translucent, like jelly, not like glass.
- Test with a 2.4 mm thick square first.

### Cut and drill the perfboard

- Cut it to 18.2 × 6.2 cm. Wear a mask and goggles: the board dust is harmful.
- Mark the two holes, one at each end of the bottom edge.
- Drill with a 3.5 mm bit, with wood underneath.

## Board

### 1. Solder the two ESP32 headers

- They go on the back of the board.
- The lower one goes on the first free row below the camera pins.
- The upper one sits 10 holes above it.
- Measure first: the two ESP pin rows must be 25.4 mm apart. 22.9 mm won't fit.
- Keep the ESP32 plugged into them while you solder, so they stay straight.

### 2. Solder the five camera headers

- They go on the front of the board, with CAM 3 in the center.
- Count 14 holes from the center of one to the center of the next.
- Solder one pin, check that it is straight, then solder the rest.

### 3. Solder the rest on the back

- MCP23017 socket, without the chip for now.
- Capacitor lying down: the light stripe is GND.
- Leave the two lowest rows of holes free in the middle of the board: the printer dock goes there.

### 4. Connect 3V3 and GND

- ESP 3V3: pins 1 and 17 of all five cameras, 9 and 18 of the MCP.
- ESP GND: pin 2 of the cameras, 10, 15, 16 and 17 of the MCP.
- 100 nF between pins 9 and 10 of the MCP.
- 100 µF between 3V3 and GND, near CAM 1. The light stripe is GND.
- Follow the names printed on your camera. Seen from the back, the order is mirrored.

### 5. Connect the 12 image wires

- D0 to D3: GPIO 4, 5, 6, 7 to pins 16, 15, 14, 13.
- D4 to D7: GPIO 15, 16, 17, 18 to pins 12, 11, 10, 9.
- XCLK: GPIO 1 to 8, through the 47 Ω resistor, near the ESP. PCLK: GPIO 2 to 7.
- VSYNC: GPIO 42 to 5. HREF: GPIO 41 to 6.
- Each wire runs through all five cameras. First solder only as far as CAM 2 and 3, and leave the others until the two-camera test passes.

### 6. Connect SDA and SCL

- SDA: GPIO 40 to pin 4 of the cameras and 13 of the MCP.
- SCL: GPIO 39 to pin 3 of the cameras and 12 of the MCP.
- One 4.7 kΩ resistor from each wire to 3V3.

### 7. Connect the PWDN of each camera

- Pins 21, 22, 23, 24 and 25 of the MCP, in order from CAM 1 to CAM 5.
- They go to pin 18 of each camera, with a separate wire for each.
- One 4.7 kΩ resistor from each wire to 3V3.

### 8. Solder the printer wires

- Four 12 cm wires. The other ends go to connector J1, later on.
- 5 V and GND: thick AWG 22 wire.
- Printer RX: GPIO 8.
- Printer TX: GPIO 3, through the 1 kΩ resistor.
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
- One 4.7 kΩ resistor from SD_CS to 3V3.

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
- Set up the Arduino IDE as shown in [test sketches](../codigo/README.md). Use the ESP's UART port.
- Upload tests 1 to 6, one at a time: [01-esp](../codigo/01-esp/01-esp.ino), [02-tela](../codigo/02-tela/02-tela.ino), [03-cartao](../codigo/03-cartao/03-cartao.ino), [04-expansor](../codigo/04-expansor/04-expansor.ino), [05-encoder-e-botao](../codigo/05-encoder-e-botao/05-encoder-e-botao.ino) and [06-uma-camera](../codigo/06-uma-camera/06-uma-camera.ino).
- While programming through the ESP, keep the power bank off.

### 14. Test with two cameras

- Fit CAM 2 and upload [07-duas-cameras](../codigo/07-duas-cameras/07-duas-cameras.ino). It switches between the two 100 times.
- Clean image on both: carry on.
- Streaks or glitches: stop here, before soldering the rest.

### 15. Fit the other three cameras

- Unplug everything and solder the image wires of CAM 1, 4 and 5. Look for shorts again.
- Upload [08-cinco-cameras](../codigo/08-cinco-cameras/08-cinco-cameras.ino) and take a sequence with all five.
- Then upload [09-energia](../codigo/09-energia/09-energia.ino) and leave it on the power bank for 10 minutes.
- Remove the film from the lenses.
- Set the focus in test 8: press the encoder to zoom in and turn each lens until text 2 meters away is sharp. Lock it with a dot of hot glue. You cannot do it once the case is closed.

## Camera

### 16. Fit the lens ring and panel

- Put the ring on the front and the panel inside it.
- Glue the green ring into the middle hole with a tiny drop of super glue. Let it dry with the window open: the fumes fog the lenses, which go in later.
- The two pegs on the panel go into the middle holes.
- Two M3 × 8 mm screws, from inside, pull the two together.
- Tighten only until they touch: the thread is in the plastic.

### 17. Put the nut and magnets in the front

- The 1/4" nut drops into the hexagonal pocket in the floor, under the middle lens. It is the tripod thread.
- The magnets go into the two round holes beside it: one with its north side down and the other with its south.
- If you can't tell which is which, that's fine: one should pull and the other push a third magnet.
- A dab of hot glue holds each one, without getting into the thread.

### 18. Mount the board in the front

- The lenses go into the five holes of the ring.
- Check from outside that they are centered.
- Two M3 × 8 mm screws at the ends of the bottom edge. The middle just rests.

### 19. Prepare the flash mount

- Glue the two magnets inside the top, one with its north side up and the other with its south.
- If you can't tell which is which, that's fine: one should pull and the other push a third magnet.
- Pass the wires of the 3-jumper female housing through the oval hole, from top to bottom.
- It sits in the block at the top, with its opening facing up. Glue it.
- Cut the other ends and solder them to the board: GPIO 38 of the ESP, 5 V in the middle, and GND.
- One 4.7 kΩ resistor from GPIO 38 to GND.
- With 5 V in the middle, a reversed flash damages nothing.

### 20. Prepare the printer dock

- Glue the oval trim into the bottom hole, from outside.
- J1 is the 6-pin female header. Pin 1 goes on the screen side.
- Join legs 1 and 2 (5 V) and legs 3 and 4 (GND), each pair with its thick wire. RX goes to leg 5 and TX to leg 6.
- Lower the connector in from inside, opening facing down, until its back is flush with the floor of the trim.
- Glue around it and insulate the legs.

### 21. Fit the shutter button

- Put the round trim in the hole, from outside.
- Try the button from inside: turn the trim until the button slides without rubbing.
- Glue only the trim, with two small drops, and let it dry.
- Put the button in from inside and slide the switch underneath until it passes the ridge.
- Press it a few times: it should click.

### 22. Mount the screen

- Glass facing out, with the card opening facing up.
- Tilt the screen in: the bottom edge goes first, under the two hooks. Then push the top flat.
- Two clips at the top, with M3 × 8 mm screws. To take the screen out, undo only these.

### 23. Glue the card and flash trims

- The short one goes in the flash hole, around the black housing.
- The long one goes in the card hole, with the slot on the screen side.
- Put a card in before gluing: it has to go down into the reader.
- One drop of super glue at each end, with the window open.

### 24. Mount the encoder

- The shaft comes out through the round hole.
- Two clips, with M3 × 8 mm screws.

### 25. Fit the USB-C input

- It goes on the shelf, with its opening facing the hole in the side.
- Put the trim on from outside: it centers the input.
- Try a cable, which has to go all the way in.
- Fix the board with hot glue and the trim with super glue.

### 26. Close the camera

- Bend the wires away from the lenses, the screw posts and the two hooks at the top.
- Test everything once more with the case held together.
- Tilt the back about 15 degrees, catch the two hooks at the top and lower the bottom until it closes.
- Two M3 × 30 mm countersunk screws, at the bottom.
- To open it, do the reverse: undo the two screws and pull from the bottom. Never pull from the top, or the hooks break.
- Once closed, the ESP's USB port stays inside.

### 27. Fit the dial and the card

- Line up the flat side of the shaft and push the dial on.
- It should press and click.
- The card goes down through the slot in the trim. If it gets stuck, turn it around: don't force it.

## Flash (optional)

### 28. Fit the flash pins and magnets

- Solder three 8 cm wires to the short side of the pins: S, 5 V in the middle, and GND.
- The pins go down through the oval foot. Put hot glue around them.
- Let the magnets stick to the ones in the camera, with the plastic in between, and mark the side facing up.
- Glue each one into its hole with that same side up.

### 29. Fit the LED and close the flash

- Solder the wires to S, + and G on the LED board. Read the names on yours.
- The LED faces the thin window. A dab of hot glue at each corner.
- Place the cover 2 mm off toward the screw side and slide it into line: the hook holds the other end.
- One M3 × 16 mm countersunk screw closes it.

### 30. Attach the flash to the camera

- It snaps on by itself. To remove it, pull up.
- Test it with [11-flash](../codigo/11-flash/11-flash.ino). It lights for half a second and turns off by itself. Never go past 5 seconds.
- If left on, the LED gets hot and softens the PLA.
- Don't light the flash while printing: both together draw too much current.

## Printer module (optional)

### 31. Fit the connector foot and magnets

- Join pins 1 and 2 (5 V) and pins 3 and 4 (GND) on the short side, each pair with a 10 cm AWG 22 wire. Pins 5 (RX) and 6 (TX) get thin wire.
- The header goes in from under the foot, with the long pins facing up.
- Glue the foot from inside the module, with pin 1 on the camera's screen side.
- Let the magnets stick to the ones in the camera, with the plastic in between, and mark the side facing up.
- Glue each one into its hole with that side up.

### 32. Check the printer signal

- Check the label or manual for the order of the 5 wires and whether it takes 5 V.
- On the QR701 they are usually GND, RX, TX, DTR and VH.
- Power it alone from 5 V and measure the idle TX against GND.
- Close to +3.3 V: carry on.
- +5 V or negative: don't connect it to the ESP. Negative means the RS232 version, the wrong one.

### 33. Prepare the printer cable

- Cut the loose end of the 5-wire cable.
- Splice it to the foot's wires: VH to pins 1 and 2, GND to pins 3 and 4, RX to 5 and TX to 6.
- DTR stays loose.
- Solder and insulate each splice, and the end of DTR too.

### 34. Mount the printer

- It goes in through the front of the module. Retract the gray latches at the ends.
- The blue bezel holds the long edges, with its opening on the hinge side.
- The four pegs on the bezel go into the corner holes. Two M3 × 8 mm screws, tightened from inside.
- Check that the paper door opens fully.

### 35. Plug in the printer cable

- The white 5-pin connector goes into the back of the printer.
- If it hits the cover, make the cover deeper in the model.
- Secure the spare cable in a corner, away from the latch.

### 36. Fit the latch and close the module

- The green latch goes in from inside, and its two teeth come up through the slots.
- Tilt the cover and catch the two bottom hooks first. Close it upward, with the key showing through its window. The tip of each spring goes between two posts on the cover.
- Two M3 × 16 mm countersunk screws, at the top.
- Push the key toward the arrow: it should spring back by itself.

### 37. Check the pins before docking

- Everything off. Multimeter on beep, from the printer cable to the foot: VH to pins 1 and 2, GND to 3 and 4, RX to 5 and TX to 6.
- Pin 2 to pin 3 must not beep.
- Power only the camera and measure J1: 5 V in holes 1 and 2, on the screen side, against holes 3 and 4.
- Reversed polarity destroys the printer.

### 38. Dock the printer to the camera

- With the camera off, bring the module up from below and push until it clicks.
- The magnets pull the front in and the wires connect by themselves.
- Test it with [10-impressora](../codigo/10-impressora/10-impressora.ino). With everything built, upload [12-camera-completa](../codigo/12-camera-completa/12-camera-completa.ino).
- To remove it, hold the module, push the green key toward the arrow and pull straight down.
- Without the module, the thread in the front fits a tripod.
