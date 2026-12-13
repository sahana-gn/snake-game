import DirectionPad from "../components/molecules/DirectionPad";
import GameSettings from "../components/molecules/GameSettings";
import ScoreCard from "../components/molecules/ScoreCard";
import GameBoard from "../components/organisms/GameBoard";
import GameControls from "../components/organisms/GameControls";
import GameHeader from "../components/organisms/GameHeader";
import GameLayout from "../components/templates/GameLayout";
import useSnakeGame from "../hooks/useSnakeGame";
import useSound from "../hooks/useSound";

const STATUS_LABELS = {
  ready: "Ready", running: "Playing", paused: "Paused", gameover: "Game over", won: "You won",
};

export default function SnakeGame() {
  const { soundEnabled, toggleSound, playSound } = useSound();
  const game = useSnakeGame(playSound);
  const active = game.status === "running" || game.status === "paused";

  return (
    <GameLayout
      header={<GameHeader />}
      scores={<>
        <ScoreCard label="Score" value={game.score} />
        <ScoreCard label="Best" value={game.bestScore} highlight />
        <div className="score-card">
          <span className="score-card__label">State</span>
          <span className={`arcade__status arcade__status--${game.status}`} role="status">
            {STATUS_LABELS[game.status]}
          </span>
        </div>
      </>}
      controls={<GameControls status={game.status} onStart={game.startGame} onPause={game.togglePause} onRestart={game.restartGame} />}
      board={<GameBoard
        snake={game.snake} food={game.food} status={game.status}
        direction={game.direction} score={game.score} round={game.round} lastFood={game.lastFood}
        onStart={game.startGame} onResume={game.togglePause} onDirectionChange={game.changeDirection}
      />}
      settings={<GameSettings
        difficulty={game.difficulty} onDifficultyChange={game.changeDifficulty}
        soundEnabled={soundEnabled} onSoundToggle={toggleSound} disabled={active}
      />}
      directionPad={<DirectionPad onDirectionChange={game.changeDirection} disabled={game.status !== "running"} />}
    />
  );
}
