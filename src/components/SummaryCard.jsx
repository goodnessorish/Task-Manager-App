export default function SummaryCard({ label, count, variant }) {
  return (
    <div className={`summary summary--${variant}`}>
      <span className="summary__count">{count}</span>
      <span className="summary__label">{label}</span>
    </div>
  );
}
