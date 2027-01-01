<p align="right"><b>English</b> · <a href="README.pt.md">Português</a></p>

# Fit test

Print this before the whole case. These are pieces cut from the actual case 13 design, so what fits here should fit there. It uses about 70 g of filament.

![The test plate, with numbered parts](foto.png)

Open [mesa-teste.3mf](mesa-teste.3mf) in your slicer. 0.2 mm layers, **no supports**, any color. To print a single test, use the [stl](stl) folder (file names are in Portuguese). The green parts in the picture are the same as the camera's: if they come out well, keep them. They are also available one by one in [3d/stl](../stl).

## What to test

| No. | Fit | It is right if |
|---|---|---|
| 1 | Encoder on the four posts, with two clips and two M3 × 8 screws. Then the dial on the shaft | The shaft comes straight through the hole, and the dial goes on firmly and turns without rubbing |
| 1 | Button trim from outside, button from inside, and the 12 × 12 switch on its shelf | The button clicks and comes back by itself |
| 1 | USB-C trim from outside and the small USB-C board on its shelf | The cable goes all the way in |
| 1 | Both corners together, with one M3 × 30 screw from behind | The seam closes with no gap |
| 2 | Back hook, tilted, going into the front one | It catches, and does not open when pulled straight |
| 3 | Screen: lower edge in the hooks, four holes on the pins, two clips on top | The whole picture shows in the window |
| 3 | Card trim from above and an SD card through the slot | The card goes into the reader without twisting |
| 4 | Two lenses in the two holes, side by side | The lenses go in, and the blue boards do not touch |

Do not glue anything yet.

## If it does not fit

- **Everything a bit tight:** in Cura, set **Horizontal Expansion** to -0.1 mm and reprint only the part that was tight. Use the same value for the case.
- **Everything loose:** set it to +0.1 mm.
- **Only one part does not fit:** it has a different size. Measure it with calipers and change the design before printing the case. Some 2.8" screens are 81 × 51 mm, and the case expects 86 × 50 mm.

This test was only checked on a computer. Nobody has printed it yet.
