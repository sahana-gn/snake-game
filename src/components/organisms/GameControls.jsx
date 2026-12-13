import Button from "../atoms/Button";

export default function GameControls({ status, onStart, onPause, onRestart }) {
  const active = status === "running" || status === "paused";
  const label = status === "running" ? "Pause" : status === "paused" ? "Resume" : "Start game";
  return (
    <div className="arcade__actions">
      <Button onClick={active ? onPause : onStart}>{label}</Button>
      <Button variant="secondary" onClick={onRestart}>Restart</Button>
    </div>
  );
}
