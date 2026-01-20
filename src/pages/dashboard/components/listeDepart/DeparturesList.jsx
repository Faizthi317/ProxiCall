import { STATUS_COLORS, formatTime } from "../../../../MockData";
import './DeparturesList.css'

function Badge({ tone = "ok", children }) {
  return <span className={`badge-chip ${tone}`}>{children}</span>;
}

export default function DeparturesList({ departures }) {
  return (
    <div className="card">
      <div className="card-title">Messages de départ</div>
      <ul className="list">
        {departures.map((d) => (
          <li key={d.id} className="list-item">
            <div className="list-main">
              <strong>{d.kind}</strong> • {d.location}
              <span className="dim"> — {formatTime(d.time)}</span>
            </div>
            <div className="list-meta">
              <Badge tone={STATUS_COLORS["EN DÉPART"]}>EN DÉPART</Badge>
              <span className="sep">•</span>
              {d.engines.join(", ")}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
