import { STATUS_COLORS, formatTime } from "../../../../MockData";
import './EnginesTable.css'

function Badge({ tone = "ok", children }) {
  return <span className={`badge-chip ${tone}`}>{children}</span>;
}

export default function EnginesTable({ engines }) {
  return (
    <div className="card">
      <div className="card-title">Engins</div>
      <div className="table">
        <div className="thead">
          <div>Engin</div>
          <div>Type</div>
          <div>Statut</div>
          <div>MàJ</div>
        </div>
        <div className="tbody">
          {engines.map((e) => (
            <div className="tr" key={e.id}>
              <div>{e.name}</div>
              <div>{e.type}</div>
              <div><Badge tone={STATUS_COLORS[e.status]}>{e.status}</Badge></div>
              <div>{formatTime(e.updatedAt)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
