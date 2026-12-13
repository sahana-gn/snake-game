import { DIFFICULTIES } from "../../constants/game";

export default function GameSettings({
  difficulty,
  onDifficultyChange,
  soundEnabled,
  onSoundToggle,
  disabled = false,
}) {
  return (
    <div className="game-settings">
      <fieldset
        className="difficulty-picker"
        disabled={disabled}
      >
        <legend className="settings-label">Game speed</legend>

        <div className="difficulty-picker__options">
          {Object.entries(DIFFICULTIES).map(([value, option]) => (
            <label className="difficulty-option" key={value}>
              <input
                type="radio"
                name="difficulty"
                value={value}
                checked={difficulty === value}
                onChange={() => onDifficultyChange(value)}
              />

              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="settings-hint">{disabled ? "Finish this round to change speed." : "Choose your pace before starting."}</p>

      <button
        type="button"
        className="sound-toggle"
        aria-pressed={soundEnabled}
        onClick={onSoundToggle}
      >
        <span className="settings-label">Sound effects</span>

        <span className="sound-toggle__status">
          <span
            className="sound-toggle__track"
            aria-hidden="true"
          >
            <span className="sound-toggle__thumb" />
          </span>

          {soundEnabled ? "On" : "Off"}
        </span>
      </button>
    </div>
  );
}
