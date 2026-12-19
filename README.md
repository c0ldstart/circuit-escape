# Escape the Circuit

A puzzle game where you repair broken circuits to power doors, motors and machines.

## Status: MVP (Level 1: Lights On)

- One level: a 9 V battery, a resistor you choose, and an LED that opens a door.
- Current is computed as `I = (V_supply − V_forward) / R`.
- Win: the LED gets between 5 mA and 20 mA.
- Lose: 30 mA or more burns the LED out.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Roadmap

1. Click-to-connect wiring instead of a fixed loop.
2. Level 2: two switches in series, both must close to open the door.
3. Level 3: a capacitor to smooth a sagging supply under load.
4. Level 4: find a hidden short with a virtual multimeter.
5. Logic gates, timers and light sensors.

## Layout

- `index.html`: the whole game for now (markup, styles, and a small solver).
