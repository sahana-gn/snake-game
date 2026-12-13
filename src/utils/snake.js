import {
  DIRECTIONS,
  GRID_SIZE,
  INITIAL_SNAKE,
} from "../constants/game.js";

export function isSameCell(first, second) {
  return first.x === second.x && first.y === second.y;
}

export function createInitialSnake() {
  return INITIAL_SNAKE.map((segment) => ({ ...segment }));
}

export function createFood(snake) {
  const emptyCells = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = { x, y };

      if (!snake.some((segment) => isSameCell(segment, cell))) {
        emptyCells.push(cell);
      }
    }
  }

  // Filling the entire board wins the game.
  if (emptyCells.length === 0) {
    return null;
  }

  const index = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[index];
}

export function isOppositeDirection(current, next) {
  const first = DIRECTIONS[current];
  const second = DIRECTIONS[next];

  if (!first || !second) {
    return false;
  }

  return (
    first.x + second.x === 0 &&
    first.y + second.y === 0
  );
}

export function moveSnake(snake, direction, food) {
  const movement = DIRECTIONS[direction];

  const head = {
    x: snake[0].x + movement.x,
    y: snake[0].y + movement.y,
  };

  const hitWall =
    head.x < 0 ||
    head.x >= GRID_SIZE ||
    head.y < 0 ||
    head.y >= GRID_SIZE;

  const ateFood = food !== null && isSameCell(head, food);

  // The tail moves away unless the snake is growing.
  const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

  const hitBody = bodyToCheck.some((segment) =>
    isSameCell(segment, head)
  );

  if (hitWall || hitBody) {
    return {
      snake,
      ateFood: false,
      gameOver: true,
    };
  }

  const nextSnake = [head, ...snake];

  if (!ateFood) {
    nextSnake.pop();
  }

  return {
    snake: nextSnake,
    ateFood,
    gameOver: false,
  };
}