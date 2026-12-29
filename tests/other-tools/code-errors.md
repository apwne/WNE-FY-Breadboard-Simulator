# Code error test, December 29, 2026 (UTC)
- Simulator 3.1: automated, one screenshot per case, not included here.
- Thonny 5.0.1, Linux, MicroPython 1.22.1 local back-end, no Pico: one screenshot per case, not included here.
- Wokwi: default Pico, MicroPython 1.28.0, not signed in, 9 s wait. In all 17 runs, including the correct program, the terminal was blank until it got an Enter key. The first E2 read caught only one letter and was rerun. Messages were read from the terminal text.
- Tinkercad: micro:bit Python. Messages were read from the error panel. Its program has one more line after line 5. E13 was watched for over 70 s of simulated time. E12 started with no message and was not watched to the end.
- Wokwi and Tinkercad pages ran with a replaced frame timer because the browser pane was hidden.
- For reference, desktop Python 3.13 (command line, the same interpreter text Thonny shows) names the cause in 15 of 16 and suggests a right fix in 5 (E1, E3, E6, E7, E16).
- No independent check of the scores.
