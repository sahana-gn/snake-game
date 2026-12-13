export default function GameLayout({ header, scores, controls, board, settings, directionPad }) {
  return (
    <main className="arcade">
      {header}
      <div className="arcade__cabinet">
        <div className="arcade__scores">{scores}</div>
        {controls}
        {board}
        <p id="game-instructions" className="arcade__instructions">
          <kbd>↑ ↓ ← →</kbd> or <kbd>W A S D</kbd> to move <span>·</span> <kbd>Space</kbd> to pause
        </p>
      </div>
      <div className="arcade__bottom">
        {settings}
        <div className="arcade__touch">
          <span className="settings-label">TOUCH CONTROLS</span>
          {directionPad}
        </div>
      </div>
      <footer className="arcade__footer">Collect food. Avoid walls. Outgrow your best.</footer>
    </main>
  );
}
