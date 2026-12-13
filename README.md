# Snake Arcade

A responsive React Snake game with a navy and cyan arcade theme, glowing food, animated score feedback, swipe and touch controls, and synthesized retro sounds. No external sound or font downloads are needed.

## Run locally

From the `snake-game` folder, run `npm install` if dependencies are missing, then `npm run dev`. Open the Local URL printed by Vite.

## Controls

- Arrow keys or WASD: turn.
- Space: pause/resume when focus is outside an interactive button. Focused buttons retain normal Enter/Space activation.
- Enter: start a round when focus is outside a button or form control.
- On touchscreens, use the direction pad or swipe on the board.
- Leaving the tab/window pauses the game; resume manually.
- Choose Chill, Classic, or Turbo before starting a round. Speed is locked during a round, including while paused.
- Best score and sound preference are stored in this browser when storage is available. Sound begins after a user interaction.

## Atomic structure

`atoms` contains reusable buttons; `molecules` combines controls into score cards, settings, and a direction pad; `organisms` contains the board, header, and action controls. `GameLayout` arranges these sections. `SnakeGame` connects them to the game and audio hooks. Constants and pure movement utilities live outside components.

## Check and build

```sh
npm test
npm run lint
npm run build
npm run preview
```

`dist/` is the production output. It can be hosted by a static hosting provider using `npm run build` as the build command and `dist` as the publish directory. This local update does not publish, commit, or push the project.

## Project flow, design, and deployment

See [the project guide](docs/PROJECT.md) for game-flow and architecture diagrams, the visual design, deployment steps, and the planned code walkthrough.


## Diagrams

### Game flow

![Game flow](docs/images/snake-game-flow.png)

### Code architecture

![Code architecture](docs/images/snake-code-architecture.png)

