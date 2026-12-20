<p align="center">
  <img src="assets/9-maze-trace-exit.svg" alt="logo" width="100">
</p>
<div align="center">

# Circuit Escape
*Someone locked you in a room with a dead circuit. The only way out is to fix it.*

Pick the right parts, wire up the logic, and bring the door back to life.<br>
Twenty rooms, one browser tab, zero installs.

</div>

## 🎮 How to play

1. Read the story and look at the broken circuit.
2. Pick the part that makes the circuit work.
3. Hit **Check circuit** and watch the LED and the door.
4. Stuck? Press **Hint** for a nudge.
5. Solved it? Hit **Next level** and keep going.

Too much power and the LED burns out. Too little and it barely glows. Find the sweet spot.

## 🚪 The rooms

| # | Room | What you'll do |
|---|------|----------------|
| 1 | Lights On | Pick a resistor so the LED doesn't burn out |
| 2 | Dim Lamp | Make the lamp bright enough, but not too bright |
| 3 | Current Limit | Keep the LED safe with the right resistor |
| 4 | Two Switches | Both switches must be closed to open the door |
| 5 | Either Way | Either switch can open the door |
| 6 | Three Switches | Every switch has to be on |
| 7 | Battery Stack | Stack batteries to reach the right power |
| 8 | Motor Speed | Slow the motor down with a resistor |
| 9 | Voltage Divider | Split the power to get the exact voltage |
| 10 | Fuse Choice | Pick a fuse that protects the wire |
| 11 | Hidden Short | Find the sneaky bypass wire and cut it |
| 12 | Reverse Polarity | Turn the LED the right way round |
| 13 | Light at Night | Only switch on when it gets dark |
| 14 | Porch Timer | Keep the light on for just the right time |
| 15 | Inverter | Flip the signal |
| 16 | Exact Match | Find the gate that only lights up when the inputs differ |
| 17 | Shared LEDs | Two LEDs share one resistor |
| 18 | Two LEDs in a Row | Share the 9 V power between two LEDs in a row |
| 19 | Keycard Vault | Use A and B together, or the master key C |
| 20 | Final Power | Put it all together and open the final door |

## ✨ Extras

- 🌙 Dark mode and ☀️ light mode, switchable from the top bar
- 🔌 A circuit board in the background that lights up wherever your cursor goes
- 💾 Your progress is saved in the browser, so you can come back later
- 🕹️ Works on a laptop, a tablet or a phone

## 🧰 Running it

Open `index.html` in any browser. That's it. No install, no build, no internet needed.

## 🛠️ For tinkerers

Want to check that every room can be solved? Run:

```
node scripts/verify-levels.js
```

Levels live in the `LEVELS` list inside `index.html`, so you can add your own.

## 🗺️ Coming soon

- Wire things up yourself instead of picking from fixed circuits
- A multimeter to hunt down faults
- Logic gates you can chain together
- A level editor

## 🤝 Contributing

Got a clever room in mind? Open an issue or a pull request.
Read the [CONTRIBUTING](CONTRIBUTING.md) first.

## 📜 License

Released under the [MIT LICENSE](LICENSE). Play it, change it, share it.

