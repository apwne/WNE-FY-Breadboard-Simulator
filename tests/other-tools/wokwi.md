# Wokwi run, December 29, 2026 (UTC), wokwi.com, not signed in
Board: default Raspberry Pi Pico, MicroPython v1.28.0. Supply is the Pico's 3V3 pin because Wokwi has no battery pack.
The browser pane was hidden, which slowed the page to about 3% speed, so the page's frame timer was replaced to run at 100%. The first F31 run also stayed blank at normal timing.

- Control LED + 220 ohm: LED lights, no message.
- F7: cannot be built (no regulator, battery pack or motor board).
- F10 no resistor: LED lights at full brightness, no message.
- F13 LED reversed: LED stays dark, no message.
- F14 rails joined: LED goes dark, no message. Same circuit without the joining wire lights the LED.
- F24 LED on GP15, code on GP16: LED stays dark, no message.
- F27 no pull-up: LED stays on, terminal prints "Pressed: LED on" although the button is not pressed. No warning. With PULL_UP it prints "Released: LED off".
- F29 missing colon: terminal blank after 6 s and 9 s. After a click and Enter: File "main.py", line 6 / SyntaxError: invalid syntax
- F31 missing indent: terminal blank after 9 s and 27 s. After clicking the terminal and pressing Enter: Traceback (most recent call last): File "main.py", line 7 / SyntaxError: invalid syntax
- Correct program that imports WNE103: terminal also blank (library not available; keypress not tried).
- Control with time.sleep(2) then a NameError: shown at once without a keypress.
- Editor: indents after a colon; suggests words already in the file while typing.
