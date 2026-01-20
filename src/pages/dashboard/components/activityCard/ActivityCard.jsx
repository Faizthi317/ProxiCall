import { formatTime } from "../../../../MockData";
import './ActivityCard.css'

export default function ActivityCard({ events }) {
  return (
    <div className="card">
      <div className="card-title">Activité récente</div>
      <ul className="timeline">
        {events.map((e) => (
          <li key={e.id}>
            <span className="dot" />
            <div>
              <div className="t-title">{e.title}</div>
              <div className="t-sub">{formatTime(e.time)}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
