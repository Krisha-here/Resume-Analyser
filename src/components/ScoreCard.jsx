export default function ScoreCard({ label, score, detail }) {
  const hasScore = score !== null && score !== undefined && score !== '' && Number.isFinite(Number(score));
  const numericScore = hasScore ? Math.max(0, Math.min(100, Number(score))) : null;
  return (
    <article className="score-card">
      <div className="score-card-heading"><span>{label}</span><span className="score-dot" /></div>
      {hasScore ? (
        <div className="score-body">
          <div className="score-ring" style={{ '--score-angle': `${numericScore * 3.6}deg` }}><div><strong>{numericScore}</strong><small>/ 100</small></div></div>
          <p>{detail}</p>
        </div>
      ) : <p className="score-unavailable">Not included in the response</p>}
    </article>
  );
}