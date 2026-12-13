# Snake Arcade: project guide

A browser-based Snake game built with React and Vite. The interface uses Atomic Design, with a navy and cyan arcade theme, a green snake, orange food, animations, and synthesized sounds.

## Game flow

![Game flow](images/snake-game-flow.png)

```mermaid
flowchart TD
  Open[Open game] --> Ready[Ready: choose speed and sound]
  Ready -->|Start or Enter| Play[Running]
  Play --> Input[Keyboard, direction pad, or swipe]
  Input --> Tick[Next timed movement]
  Tick --> Collision{Hit wall or body?}
  Collision -->|Yes| Over[Game over]
  Collision -->|No| Food{Eat food?}
  Food -->|No| Play
  Food -->|Yes| Grow[Grow snake, add 10 points, play sound]
  Grow --> Full{Board full?}
  Full -->|No| Spawn[Place food in an empty cell]
  Spawn --> Play
  Full -->|Yes| Win[Won]
  Play -->|Pause, Space, or leave tab/window| Paused[Paused]
  Paused -->|Resume| Play
  Over -->|Play again| Play
  Win -->|Play again| Play
```

Restart creates a fresh running round with zero points. Best score remains saved. Speed selection is locked while running or paused. Leaving the tab/window pauses the game; returning does not resume automatically.

## Code architecture

![Code architecture](images/snake-code-architecture.png)

```mermaid
flowchart TD
  Main[main.jsx: mount React] --> App[App.jsx: load game and styles]
  App --> Page[SnakeGame.jsx: connect state and UI]
  Page --> Layout[GameLayout: arrange page sections]
  Layout --> Organisms[Organisms: header, board, controls]
  Layout --> Molecules[Molecules: score card, settings, direction pad]
  Organisms --> Atoms[Atoms: Button and IconButton]
  Molecules --> Atoms
  Page --> Game[useSnakeGame: timer, input, score, status]
  Page --> Audio[useSound: audio and sound preference]
  Game --> Rules[snake.js: food, movement, collision]
  Game --> Constants[game.js: board size, speeds, points]
  Rules --> Constants
  Game -->|Game events via injected callback| Audio
  Game --> Best[localStorage: best score]
  Audio --> Preference[localStorage: sound preference]
```

Components receive data and callbacks through props. User input calls a hook action; the hook updates state; React renders the updated components. Pure movement utilities calculate the next move without changing the original snake array.

## Visual design

| Part | Design |
| --- | --- |
| Background | Deep navy with a soft blue gradient |
| Accent | Cyan `#35dcff` for headings, borders, and active controls |
| Text | Pale blue-white `#e6f5ff`; secondary text `#9bbbd0` |
| Snake | Green head and teal-green body |
| Food | Glowing orange with a pale yellow center |
| Layout | Board and settings beside each other on desktop; stacked on phones |
| Feedback | Score bounce, food pulse, floating points, entry animation, collision shake |
| Accessibility | Labeled controls, keyboard focus indicators, reduced-motion support |

A separate Figma file is optional. These diagrams and the implemented interface are enough for this project's first release. A real gameplay screenshot can be added to the README after the final visual check.

## Speeds

| Mode | Time between moves | Approximate moves per second |
| --- | --- | --- |
| Chill | 240 ms | 4.2 |
| Classic | 160 ms | 6.3 |
| Turbo | 100 ms | 10 |

A longer interval means a slower snake.

## Before pushing

Run these from `D:\projects\snake_game\snake-game`:

```powershell
npm test
npm run lint
npm run build
```

Review the files staged for the commit. Include source, tests, documentation, `package.json`, and `package-lock.json`. The existing `.gitignore` excludes `node_modules` and `dist`. Add the deployed URL and a real screenshot to the README when available.

## Deploy with Vercel

1. Push the reviewed project to your GitHub repository yourself.
2. In Vercel, create a project and import that repository.
3. Set the Root Directory to the directory containing `package.json`:
   - If GitHub shows `package.json` at its top level, keep the repository root.
   - If GitHub shows a `snake-game` folder containing it, select `snake-game`.
4. Check the deployment settings:

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

5. Deploy, then open the URL Vercel returns.
6. Test start, turns, eating, pause/resume, restart, sound toggle, and the phone layout on the deployed site.

This game uses browser storage and Web Audio; it does not need a backend, database, or environment variables. The deployed site's best score and sound preference are separate from localhost because browser storage is scoped to the site origin.

References: [Vite deployment guide](https://vite.dev/guide/static-deploy.html) and [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build).

## Code walkthrough order

After deployment, read the code in this order so each file builds on the previous one:

1. `package.json`, `index.html`, and `main.jsx`: how the app starts.
2. `constants/game.js`: coordinates, directions, speed, and scoring.
3. `utils/snake.js`: food placement, movement, growth, and collisions.
4. `hooks/useSnakeGame.js`: state, refs, callbacks, effects, timer cleanup, and input.
5. `hooks/useSound.js`: audio context, oscillators, envelopes, mute, and cleanup.
6. Atoms, molecules, and organisms: props, events, and rendering.
7. `GameLayout`, `SnakeGame`, and `App`: how all the parts connect.
8. Styles and animations: grid, positioning, responsive rules, and motion preferences.
9. Tests: the edge cases protected by each test.
