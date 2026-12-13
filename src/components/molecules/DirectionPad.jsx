import IconButton from "../atoms/IconButton";

export default function DirectionPad({
  onDirectionChange,
  disabled = false,
}) {
  return (
    <div
      className="direction-pad"
      role="group"
      aria-label="Snake direction controls"
    >
      <IconButton
        label="Move up"
        className="direction-pad__up"
        disabled={disabled}
        onClick={() => onDirectionChange("UP")}
      >
        ↑
      </IconButton>

      <IconButton
        label="Move left"
        className="direction-pad__left"
        disabled={disabled}
        onClick={() => onDirectionChange("LEFT")}
      >
        ←
      </IconButton>

      <span className="direction-pad__center" aria-hidden="true">
        ●
      </span>

      <IconButton
        label="Move right"
        className="direction-pad__right"
        disabled={disabled}
        onClick={() => onDirectionChange("RIGHT")}
      >
        →
      </IconButton>

      <IconButton
        label="Move down"
        className="direction-pad__down"
        disabled={disabled}
        onClick={() => onDirectionChange("DOWN")}
      >
        ↓
      </IconButton>
    </div>
  );
}