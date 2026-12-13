import test from "node:test";
import assert from "node:assert/strict";
import { GRID_SIZE } from "../src/constants/game.js";
import { createFood, createInitialSnake, isOppositeDirection, moveSnake } from "../src/utils/snake.js";

test("movement advances the head, removes the tail, and preserves the input", () => {
  const snake = createInitialSnake();
  const original = structuredClone(snake);
  const result = moveSnake(snake, "RIGHT", { x: 0, y: 0 });
  assert.deepEqual(result.snake[0], { x: 9, y: 10 });
  assert.equal(result.snake.length, snake.length);
  assert.deepEqual(snake, original);
  assert.equal(result.gameOver, false);
});

test("eating grows the snake and retains its tail", () => {
  const snake = createInitialSnake();
  const result = moveSnake(snake, "RIGHT", { x: 9, y: 10 });
  assert.equal(result.ateFood, true);
  assert.equal(result.snake.length, snake.length + 1);
  assert.deepEqual(result.snake.at(-1), snake.at(-1));
});

test("each wall ends the game", () => {
  for (const [head, direction] of [
    [{ x: 0, y: 5 }, "LEFT"], [{ x: GRID_SIZE - 1, y: 5 }, "RIGHT"],
    [{ x: 5, y: 0 }, "UP"], [{ x: 5, y: GRID_SIZE - 1 }, "DOWN"],
  ]) assert.equal(moveSnake([head], direction, null).gameOver, true);
});

test("moving into the body is a collision", () => {
  const snake = [{ x: 2, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 3, y: 2 }, { x: 4, y: 2 }];
  assert.equal(moveSnake(snake, "RIGHT", null).gameOver, true);
});

test("moving into the vacating tail is legal", () => {
  const snake = [{ x: 2, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 3, y: 2 }];
  assert.equal(moveSnake(snake, "RIGHT", null).gameOver, false);
});

test("food selects the only empty cell, and a full board returns null", () => {
  const full = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => ({ x: index % GRID_SIZE, y: Math.floor(index / GRID_SIZE) }));
  const last = full.pop();
  assert.deepEqual(createFood(full), last);
  assert.equal(createFood([...full, last]), null);
});

test("opposite turns are rejected, perpendicular turns are allowed", () => {
  assert.equal(isOppositeDirection("RIGHT", "LEFT"), true);
  assert.equal(isOppositeDirection("UP", "DOWN"), true);
  assert.equal(isOppositeDirection("RIGHT", "UP"), false);
});

test("initial snakes are independent copies", () => {
  const first = createInitialSnake();
  first[0].x = 0;
  assert.equal(createInitialSnake()[0].x, 8);
});
