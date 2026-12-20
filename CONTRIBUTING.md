# Contributing to Circuit Escape

Thanks for wanting to help! Circuit Escape is a small project, so contributions of any size are welcome, from fixing a typo to designing a whole new room.

## Ways to help

- **Report a bug:** open an issue with what you did, what you expected, and what happened. A screenshot helps a lot.
- **Suggest a room:** describe the story, the broken circuit and the part choices.
- **Improve the look:** UI tweaks, accessibility fixes and mobile fixes are all welcome.
- **Fix a bug:** pick an open issue, or just find one and tell us about it first.

## Making a change

1. Fork the repo and create a branch from `main`, for example `fix/hint-text` or `feature/new-room`.
2. Keep the game in one file: `index.html` holds the markup, styles, level data and engine. Don't add a build step or dependencies.
3. Check that every level still works:

   ```
   node scripts/verify-levels.js
   ```

   It must print that all levels are solvable and none starts won.
4. Open the game in a browser and test your change in light and dark mode, and on a narrow screen.
5. Open a pull request against `main`. Describe what changed and how you tested it.

## Adding or changing a room

Levels live in the `LEVELS` list in `index.html`. Each room needs:

- a `title` and a short `story`,
- a `diagram`,
- one or more `controls` with their `options`,
- a `check` function that returns a state: `win`, `warn`, `off` or `burn`, along with a message.

Run the level check after every change. A room should have exactly one correct answer unless the puzzle is about several valid options.

## Style

- Keep the story short and friendly. Explain the idea, not the maths.
- Keep the code plain: vanilla HTML, CSS and JavaScript, with no frameworks.
- Keep the changes focused. One pull request should do one thing.

## Code of conduct

Be kind and patient. We were all new once.

Thanks for playing and building with us.