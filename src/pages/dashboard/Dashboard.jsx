import { useEffect, useMemo, useState } from "react";
import KPI from "../dashboard/components/kpi/KPI.jsx";
import FiltersBar from "../dashboard/components/filtersBar/FiltersBar.jsx";
import EnginesTable from "../dashboard/components/tableEngins/EnginesTable.jsx";
import DeparturesList from "../dashboard/components/listeDepart/DeparturesList.jsx";
import StaffingCard from "../dashboard/components/effectifs/StaffingCard.jsx";
import ActivityCard from "../dashboard/components/activityCard/ActivityCard.jsx";
import { genBaseEngines, sampleDepartures, sampleActivity, formatTime } from "../../MockData.js";
import './Dashboard.css'

export default function Dashboard() {
  const [now, setNow] = useState(new Date());
  const [filters, setFilters] = useState({ service: "ALL", status: "ALL", q: "" });

  // jeu d’essai
  const baseEngines = useMemo(() => genBaseEngines(12), []);
  const [engines, setEngines] = useState(baseEngines);
  const [departures] = useState(sampleDepartures());
  const [staffing, setStaffing] = useState({
    total: 22,
    ready: 14,
    byRole: { Intervenant: 12, Chef: 2, Admin: 1, Réserve: 7 },
  });
  const [activity, setActivity] = useState(sampleActivity());

  // petite “vie” toutes les 3s
  useEffect(() => {
    const t = setInterval(() => {
      setNow(new Date());
      setEngines(prev =>
        prev.map(e => {
          if (Math.random() < 0.15) {
            const states = ["DISPONIBLE", "EN DÉPART", "INDISPO"];
            const next = states[Math.floor(Math.random() * states.length)];
            return { ...e, status: next, updatedAt: new Date() };
          }
          return e;
        })
      );
      if (Math.random() < 0.25) {
        setActivity(a => [
          { id: Date.now(), title: "Mise à jour statut engin", time: new Date() },
          ...a.slice(0, 9),
        ]);
      }
      // simulate staffing
      setStaffing(s => ({ ...s, ready: Math.max(0, Math.min(s.total, s.ready + (Math.random()<.5?-1:1))) }));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // filtrage
  const filteredEngines = engines.filter((e) => {
    const okStatus = filters.status === "ALL" || e.status === filters.status;
    const okQuery = !filters.q || `${e.name} ${e.type}`.toLowerCase().includes(filters.q.toLowerCase());
    return okStatus && okQuery;
  });

  // KPIs
  const kpiTotal = engines.length;
  const kpiReady = engines.filter(e => e.status === "DISPONIBLE").length;
  const kpiDepart = engines.filter(e => e.status === "EN DÉPART").length;

  return (
    <main className="container section">
      <div className="dash-header">
        <h1>Tableau de bord</h1>
        <div className="muted">Dernière mise à jour : {formatTime(now)}</div>
      </div>

      <section className="dash-kpis">
        <KPI label="Engins" value={kpiTotal} sub="tous services" />
        <KPI label="Disponibles" value={kpiReady} sub="peuvent partir" />
        <KPI label="En départ" value={kpiDepart} sub="en cours" />
        <KPI label="Effectifs prêts" value={`${staffing.ready}/${staffing.total}`} sub="aujourd’hui" />
      </section>

      <FiltersBar filters={filters} onChange={setFilters} />

      <section className="dash-grid">
        <div className="col">
          <DeparturesList departures={departures} />
          <ActivityCard events={activity} />
        </div>
        <div className="col">
          <EnginesTable engines={filteredEngines} />
        </div>
        <div className="col">
          <StaffingCard staffing={staffing} />
        </div>
      </section>
    </main>
  );
}
