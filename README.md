# Escape the Circuit

A puzzle game where you repair broken circuits to power doors, motors and machines.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Levels (20)

| # | Level | Mechanic |
|---|-------|----------|
| 1 | Lights On | Resistor sizing for an LED |
| 2 | Dim Lamp | Resistor sizing at 5 V |
| 3 | Current Limit | Resistor sizing at 3.3 V |
| 4 | Two Switches | AND logic in series |
| 5 | Either Way | OR logic in parallel |
| 6 | Three Switches | Three-input AND |
| 7 | Battery Stack | Series batteries reach a voltage window |
| 8 | Motor Speed | Series resistor sets motor current |
| 9 | Voltage Divider | Two resistors set an output voltage |
| 10 | Fuse Choice | Pick a fuse between normal load and wire rating |
| 11 | Hidden Short | Find and cut the bypass wire |
| 12 | Reverse Polarity | LED direction |
| 13 | Light at Night | Light sensor threshold |
| 14 | Porch Timer | RC delay (R × C) in a time window |
| 15 | Inverter | Choose the NOT gate |
| 16 | Exact Match | Choose the gate that makes XOR |
| 17 | Shared LEDs | Two LEDs in parallel on one resistor |
| 18 | Two LEDs in a Row | Series LED voltage budget |
| 19 | Keycard Vault | (A AND B) OR C |
| 20 | Final Power | Battery stack and resistor together |

Progress is saved in the browser (`localStorage`). Each level unlocks when the previous one is solved.

## Physics model

- LED current: `I = (V_supply − V_forward) / R`. Safe window 5–20 mA, burns out at 30 mA or more.
- Motor current: `I = V / (R_motor + R_series)`.
- Voltage divider: `V_out = V × R2 / (R1 + R2)`.
- Timer delay: `t ≈ 0.693 × R × C`.

This is a teaching model, not a full circuit solver. Components are idealised.

## Checking the levels

```
node scripts/verify-levels.js
```

It tries every combination of each level's controls and reports whether each level can be won, and whether any level is already won at its starting settings.

## Roadmap

1. Click-to-connect wiring instead of fixed circuits.
2. Capacitor smoothing under load (transient simulation).
3. Virtual multimeter for finding faults.
4. Logic-gate chains and flip-flops.
5. A level editor.

## Layout

- `index.html`: the game (markup, styles, level data and engine).
- `scripts/verify-levels.js`: checks that every level is solvable.
- `README.md`: this file.
- `.gitignore`: ignores common local files.
