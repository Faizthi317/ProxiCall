import './FilstersBar.css'

export default function FiltersBar({ filters, onChange }) {
  return (
    <div className="filters">
      <div className="filters-row">
        <label>
          Service
          <select
            value={filters.service}
            onChange={(e) => onChange({ ...filters, service: e.target.value })}
          >
            <option value="ALL">Tous</option>
            <option value="POMPIERS">Pompiers</option>
            <option value="POLICE">Police</option>
            <option value="SMUR">SMUR</option>
          </select>
        </label>
        <label>
          Statut
          <select
            value={filters.status}
            onChange={(e) => onChange({ ...filters, status: e.target.value })}
          >
            <option value="ALL">Tous</option>
            <option value="DISPONIBLE">Disponible</option>
            <option value="EN DÉPART">En départ</option>
            <option value="INDISPO">Indisponible</option>
          </select>
        </label>
        <label>
          Rechercher
          <input
            type="search"
            placeholder="ex : VSAV-2, Centre-ville…"
            value={filters.q}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
}
