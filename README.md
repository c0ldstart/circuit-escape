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

Progress and the chosen theme are saved in the browser (`localStorage`). Each level unlocks when the previous one is solved. Answer options are shuffled within each level, and the single-choice levels have exactly one correct answer.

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

## Interface

- **Full-screen levels:** one board at a time, with previous and next arrows on each side.
- **Top bar:** the CIRCUIT ESCAPE name, level dots (solved, current and locked), and a light/dark toggle. The header blends into the page.
- **Board:** the schematic, the door and LED, the current meter with its safe window, and the part choices. Check, Hint, Reset and Next sit under the board.
- **Dark terminal look:** monospace system fonts, phosphor-green accents, and a light theme. Dark is the default, and the system setting is followed until you choose one.
- **Background:** a circuit board whose traces light up as the cursor passes and fade out. It stays still when reduced motion is on.
- **Result:** the solved, not-yet or failed status, with the current in mA.

## Roadmap

1. Click-to-connect wiring instead of fixed circuits.
2. Capacitor smoothing under load (transient simulation).
3. Virtual multimeter for finding faults.
4. Logic-gate chains and flip-flops.
5. A level editor.

## Layout

- `index.html`: the game in one file (markup, styles, level data, engine and the background effect).
- `scripts/verify-levels.js`: checks that every level is solvable and none starts won.
- `README.md`: this file.
- `.gitignore`: ignores common local files.
