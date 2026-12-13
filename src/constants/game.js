export const GRID_SIZE = 20;

export const INITIAL_SNAKE = [
  { x: 8, y: 10 },
  { x: 7, y: 10 },
  { x: 6, y: 10 },
];

export const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const KEY_DIRECTIONS = {
  ArrowUp: "UP",
  ArrowDown: "DOWN",
  ArrowLeft: "LEFT",
  ArrowRight: "RIGHT",
  w: "UP",
  s: "DOWN",
  a: "LEFT",
  d: "RIGHT",
};

export const DIFFICULTIES = {
  easy: { label: "Chill", interval: 240 },
  medium: { label: "Classic", interval: 160 },
  hard: { label: "Turbo", interval: 100 },
};

export const POINTS_PER_FOOD = 10;

export const BEST_SCORE_KEY = "snake-club-best-score";