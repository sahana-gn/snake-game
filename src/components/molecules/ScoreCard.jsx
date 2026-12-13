export default function ScoreCard({
  label,
  value,
  highlight = false,
}) {
  return (
    <div
      className={`score-card ${
        highlight ? "score-card--highlight" : ""
      }`}
    >
      <span className="score-card__label">{label}</span>

      <span key={value} className="score-card__value">
        {String(value).padStart(3, "0")}
      </span>
    </div>
  );
}