import './StaffingCard.css'

export default function StaffingCard({ staffing }) {
  const { total, ready, byRole } = staffing;
  const pct = Math.round((ready / total) * 100);

  return (
    <div className="card">
      <div className="card-title">Effectifs</div>
      <div className="stack">
        <div className="gauge">
          <div className="gauge-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="muted">{ready}/{total} prêts</div>
        <div className="chips">
          {Object.entries(byRole).map(([role, n]) => (
            <span key={role} className="chip">{role} : {n}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
