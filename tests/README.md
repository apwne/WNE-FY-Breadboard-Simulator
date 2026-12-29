# Message tests

These tests check what the simulator tells a student. They do not measure learning, and no students took part. Claude, the AI assistant that helped build the simulator, wrote the cases, ran them and scored the messages. No second person has checked the scores.

## Planted faults

Each case starts from a correct circuit and changes one thing. The list and the scoring rules were fixed before the first run on version 3.

- **Caught:** a message names the faulty part, pin, rail or line, and states the fault or the correct fix.
- **Partly caught:** a message points to the affected part or a symptom, but not the cause.
- **Missed:** no message, or only unrelated ones.

| No. | Fault | Version 3 | Version 3.1 |
|---|---|---|---|
| 1 | Battery leads are swapped on the + and − rails | Caught | Caught |
| 2 | Motor board power leads are swapped | Partly caught | Caught |
| 3 | All three slide switch legs are in the same row | Partly caught | Caught |
| 4 | The 6 V wire is on the slide switch's middle leg | Partly caught | Caught |
| 5 | Regulator input and output are swapped | Partly caught | Caught |
| 6 | The diode is reversed | Partly caught | Caught |
| 7 | The Pico's ground is not wired to the − rail | Partly caught | Caught |
| 8 | 6 V goes straight to the Pico's VSYS pin, skipping the regulator | Caught | Caught |
| 9 | Both legs of the resistor are in the same row | Caught | Caught |
| 10 | The LED has no resistor | Caught | Caught |
| 11 | One LED leg is a row away from where it should be | Partly caught | Caught |
| 12 | The circuit is split across the center gap with no wire joining it | Partly caught | Caught |
| 13 | The LED is reversed | Caught | Caught |
| 14 | A wire joins the + rail to the − rail | Caught | Caught |
| 15 | One motor wire is loose | Caught | Caught |
| 16 | One motor's two wires are swapped, so the wheel turns backward | Missed | Missed |
| 17 | The motor board switch is off | Caught | Caught |
| 18 | The servo's battery and the Pico do not share a ground | Caught | Caught |
| 19 | The servo signal is on GP16, but the code uses GP15 | Caught | Caught |
| 20 | The servo is powered from the Pico instead of the battery | Partly caught | Partly caught |
| 21 | The IR sensor signal is on GP27, but the code reads GP26 | Caught | Caught |
| 22 | The IR sensor's ground is not connected | Caught | Caught |
| 23 | The IR sensor's power wire is on 3.3 V instead of VBUS | Caught | Caught |
| 24 | The LED is on GP15, but the code uses GP16 | Caught | Caught |
| 25 | The bump switch is wired to NC instead of NO | Missed | Missed |
| 26 | The bump switch's common wire does not reach ground | Missed | Caught |
| 27 | The code reads the bump switch without a pull-up | Caught | Caught |
| 28 | The bump switch is wired across + and −, so pressing it shorts the battery | Partly caught | Caught |
| 29 | Missing colon at the end of a `def` line | Caught | Caught |
| 30 | `=` used instead of `==` in an `if` | Caught | Caught |
| 31 | A line inside a function is not indented | Partly caught | Caught |
| 32 | `range(0, 180, 10)` stops the servo at 170° instead of 180° | Missed | Missed |
| 33 | A counting loop never increases its counter, so it never ends | Missed | Missed |

Version 3.1 was changed using these same faults, so its score shows that the changes work, not how it would do on new faults. Version 3.1.1 fixes two display bugs. Its messages for every case match version 3.1.

Ten correct circuits (C1 to C10) were run as well. Version 3 gave warnings on 4 of them in Circuit health, and version 3.1 gave no false alarm. When the power switch of the robot circuit (C5) is turned off, both versions say "The Pico has no power." That is true, so it is not counted.

Twelve more faults (N1 to N12) and four more correct circuits (K1 to K4) were written before the version 3.1 changes were coded. Cases B1 to B6 and X1 to X6 are setup checks and are not scored.

## Code errors

Sixteen common beginner errors were tried in the simulator, Thonny with MicroPython, Wokwi and Tinkercad. Eight follow Pritchard (2015), arXiv 1509.07238, and Claude chose the other eight. The rules were fixed before any run. For the first message shown:

- **Line:** it points to the planted line, or for an unclosed bracket or quote to that line or the next one.
- **Cause:** it says what is wrong with which word, symbol or value. "invalid syntax" alone is a no.
- **Fix:** it says what to write or do instead.

## Files

| File | Contents |
|---|---|
| `cases.js` | All circuit cases, built inside the simulator page |
| `code-error-cases.json` | The 16 programs with errors and one correct program |
| `results/` | Scores and every saved message |
| `other-tools/` | Notes on the runs in Thonny, Wokwi and Tinkercad |

## Running the tests

With Node 20.11 or later, from this folder:

```
npm install playwright
npx playwright install chromium
node run-circuits.mjs out-circuits
node run-code-errors.mjs out-code-errors
```

Each command writes the messages to `raw.json` and saves screenshots. Scoring was done by reading the messages.
