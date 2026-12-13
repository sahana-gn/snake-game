import { useRef } from "react";
import { GRID_SIZE } from "../../constants/game";
import Button from "../atoms/Button";

const MESSAGES = {
  ready: { title: "Ready, player?", description: "Collect food. Avoid walls and your own tail.", button: "Let's play" },
  paused: { title: "Take a breather.", description: "Your snake will wait.", button: "Resume game" },
  gameover: { title: "Game over", description: "Every great score starts with another try.", button: "Play again" },
  won: { title: "Board complete!", description: "Every cell. Every snack. Legendary.", button: "Play again" },
};

function cellStyle(cell) {
  return {
    left: `${cell.x / GRID_SIZE * 100}%`, top: `${cell.y / GRID_SIZE * 100}%`,
    width: `${100 / GRID_SIZE}%`, height: `${100 / GRID_SIZE}%`,
  };
}

export default function GameBoard({ snake, food, status, direction, score, round, lastFood, onStart, onResume, onDirectionChange }) {
  const pointerRef = useRef(null);
  const message = MESSAGES[status];

  function handlePointerDown(event) {
    if (status !== "running" || !event.isPrimary || event.button !== 0) return;
    pointerRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event) {
    const start = pointerRef.current;
    pointerRef.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return;
    onDirectionChange(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "RIGHT" : "LEFT") : (dy > 0 ? "DOWN" : "UP"));
  }

  return (
    <section className="board-frame" aria-label="Snake game board" aria-describedby="game-instructions">
      <div
        className={`game-board game-board--${status}`}
        style={{ "--grid-size": GRID_SIZE }}
        onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerRef.current = null; }}
        onLostPointerCapture={() => { pointerRef.current = null; }}
      >
        <div key={round} className="game-board__pieces" aria-hidden="true">
          {snake.map((segment, index) => (
            <div key={index} className={`snake-segment ${index === 0 ? `snake-segment--head snake-segment--${direction.toLowerCase()}` : ""}`} style={cellStyle(segment)} />
          ))}
          {food && <div key={`food-${food.x}-${food.y}`} className="snake-food" style={cellStyle(food)} />}
          {lastFood && <div key={`burst-${score}`} className="food-burst" style={cellStyle(lastFood)}><span>+10</span></div>}
        </div>
        {message && (
          <div className="board-overlay">
            <div className="board-overlay__content" key={status}>
              <span className="board-overlay__symbol" aria-hidden="true">{status === "gameover" ? "×" : status === "won" ? "★" : "✦"}</span>
              <h2>{message.title}</h2>
              <p>{message.description}</p>
              {(status === "gameover" || status === "won") && <p className="board-overlay__score">Final score: {score}</p>}
              <Button onClick={status === "paused" ? onResume : onStart}>{message.button}</Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
