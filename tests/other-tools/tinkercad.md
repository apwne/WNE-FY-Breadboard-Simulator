# Tinkercad run, December 29, 2026 (UTC), tinkercad.com, signed in
Supply: one 4 x AA battery pack (6 V). No breadboard, parts wired directly. The page's frame timer was replaced so that it ran at normal speed in a hidden browser pane.
Tinkercad has no Raspberry Pi Pico and no MicroPython. Code was tried on its micro:bit, which offers Python text ("basic.show_number" style, not MicroPython). The function had the same shape as the class code.

- Control LED + 220 ohm: LED lights, no message.
- F7: cannot be built as planted (no Pico or motor board).
- F10 no resistor: burst icon on the LED; on hover "Current through the LED is 487 mA, while absolute maximum is 20.0 mA."
- F13 LED reversed: LED dark, no message.
- F14 + joined to -: LED dark, no message.
- F24, F27: not run. Both depend on a Pico and MicroPython.
- Control code on micro:bit: runs, shows 3.
- F29 missing colon, micro:bit Python: line 1 highlighted, "Sorry, it seems like your code has some errors." and "1:20: error: expecting ':' near `\n`"
- F31 missing indent, micro:bit Python: line 2 highlighted, "2:1: error: expected an indented block near `basic`"
- Editor: indents after a colon. No word suggestions appeared while typing "basic.sh".

Discarded runs: the first resistor was saved as 1 ohm by mistake (433 mA message). The first code runs, including one with correct code, were invalid because the script changed the editor text without Tinkercad registering it; the page was reloaded and all three code cases rerun.
