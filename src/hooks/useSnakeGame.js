import { useCallback, useEffect, useRef, useState } from "react";

import {
  BEST_SCORE_KEY,
  DIFFICULTIES,
  DIRECTIONS,
  KEY_DIRECTIONS,
  POINTS_PER_FOOD,
} from "../constants/game";

import {
  createFood,
  createInitialSnake,
  isOppositeDirection,
  moveSnake,
} from "../utils/snake";

function createGame() {
  const snake = createInitialSnake();

  return {
    snake,
    food: createFood(snake),
    direction: "RIGHT",
    score: 0,
    status: "ready",
    round: 0,
    lastFood: null,
  };
}

function readBestScore() {
  try {
    const saved = Number(localStorage.getItem(BEST_SCORE_KEY));

    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  } catch {
    return 0;
  }
}

export default function useSnakeGame(onEvent) {
  const [game, setGame] = useState(createGame);
  const [difficulty, setDifficulty] = useState("medium");
  const [bestScore, setBestScore] = useState(readBestScore);

  const gameRef = useRef(game);
  const bestScoreRef = useRef(bestScore);

  // Store a requested turn until the next movement.
  const nextDirectionRef = useRef("RIGHT");

  // Allow only one turn between movements.
  const turnQueuedRef = useRef(false);

  const updateGame = useCallback((nextGame) => {
    gameRef.current = nextGame;
    setGame(nextGame);

    if (nextGame.score > bestScoreRef.current) {
      bestScoreRef.current = nextGame.score;
      setBestScore(nextGame.score);

      try {
        localStorage.setItem(
          BEST_SCORE_KEY,
          String(nextGame.score)
        );
      } catch {
        // The game still works when browser storage is unavailable.
      }
    }
  }, []);

  const startGame = useCallback(() => {
    nextDirectionRef.current = "RIGHT";
    turnQueuedRef.current = false;

    updateGame({
      ...createGame(),
      status: "running",
      round: gameRef.current.round + 1,
    });
    onEvent?.("start");
  }, [updateGame, onEvent]);

  const pauseGame = useCallback(() => {
    const current = gameRef.current;

    if (current.status === "running") {
      updateGame({
        ...current,
        status: "paused",
      });
    }
  }, [updateGame]);

  const togglePause = useCallback(() => {
    const current = gameRef.current;

    if (
      current.status !== "running" &&
      current.status !== "paused"
    ) {
      return;
    }

    updateGame({
      ...current,
      status:
        current.status === "running" ? "paused" : "running",
    });
  }, [updateGame]);

  const changeDirection = useCallback((nextDirection) => {
    const current = gameRef.current;

    if (
      current.status !== "running" ||
      !Object.hasOwn(DIRECTIONS, nextDirection) ||
      turnQueuedRef.current
    ) {
      return;
    }

    if (
      nextDirection === current.direction ||
      isOppositeDirection(current.direction, nextDirection)
    ) {
      return;
    }

    nextDirectionRef.current = nextDirection;
    turnQueuedRef.current = true;
  }, []);

  const changeDifficulty = useCallback(
    (value) => {
      if (["running", "paused"].includes(gameRef.current.status)) return;
      if (!Object.hasOwn(DIFFICULTIES, value)) {
        return;
      }

      setDifficulty(value);

      nextDirectionRef.current = "RIGHT";
      turnQueuedRef.current = false;

      updateGame({ ...createGame(), round: gameRef.current.round + 1 });
    },
    [updateGame]
  );

  // Move the snake repeatedly while the game is running.
  useEffect(() => {
    if (game.status !== "running") {
      return;
    }

    const timer = window.setInterval(() => {
      const current = gameRef.current;

      if (current.status !== "running") {
        return;
      }

      const direction = nextDirectionRef.current;

      const result = moveSnake(
        current.snake,
        direction,
        current.food
      );

      turnQueuedRef.current = false;

      if (result.gameOver) {
        updateGame({
          ...current,
          direction,
          status: "gameover",
        });
        onEvent?.("gameover");

        return;
      }

      const food = result.ateFood
        ? createFood(result.snake)
        : current.food;

      updateGame({
        ...current,
        snake: result.snake,
        food,
        direction,
        score:
          current.score +
          (result.ateFood ? POINTS_PER_FOOD : 0),
        status: food === null ? "won" : "running",
        lastFood: result.ateFood ? current.food : current.lastFood,
      });
      if (food === null) onEvent?.("won");
      else if (result.ateFood) onEvent?.("eat");
    }, DIFFICULTIES[difficulty].interval);

    return () => window.clearInterval(timer);
  }, [game.status, game.round, difficulty, updateGame, onEvent]);

  // Connect keyboard keys to game actions.
  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, a"))
      ) {
        return;
      }

      const key =
        event.key.length === 1
          ? event.key.toLowerCase()
          : event.key;

      const direction = KEY_DIRECTIONS[key];

      if (direction) {
        event.preventDefault();
        changeDirection(direction);
        return;
      }

      // Preserve native Enter/Space activation on focused buttons.
      if (target instanceof HTMLElement && target.closest("button") &&
          (event.code === "Space" || event.key === "Enter")) return;

      if (event.code === "Space") {
        event.preventDefault();

        if (!event.repeat) {
          togglePause();
        }
      }

      if (
        event.key === "Enter" &&
        !event.repeat &&
        ["ready", "gameover", "won"].includes(
          gameRef.current.status
        )
      ) {
        event.preventDefault();
        startGame();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [changeDirection, togglePause, startGame]);

  // Pause when the player leaves the tab or window.
  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden) {
        pauseGame();
      }
    }

    window.addEventListener("blur", pauseGame);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener("blur", pauseGame);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [pauseGame]);

  return {
    ...game,
    bestScore,
    difficulty,
    startGame,
    restartGame: startGame,
    pauseGame,
    togglePause,
    changeDirection,
    changeDifficulty,
  };
}