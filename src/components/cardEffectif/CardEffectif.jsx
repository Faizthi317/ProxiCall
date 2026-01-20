import './CardEffectif.css'

const CardEffectif = () =>  {
  return (
      <div className="effectif-card" role="img" aria-label="Aperçu du tableau de bord effectifs sur PraxiCall">
        <div className="grid-demo-effectif">
          <div className="cell">
            👥 Effectifs — 12/18 prêts
          </div>
          <div className="cell">
            <span className="k-dot k-green" aria-hidden="true"></span>
            [SGT] Thibault Atone — En service
          </div>
          <div className="cell">
            <span className="k-dot k-amber" aria-hidden="true"></span>
            [CPL] Florian Dubois — En intervention (01:09)
          </div>
          <div className="cell">
            <span className="k-dot k-red" aria-hidden="true"></span>
            [CMT] Tom Smith — Hors service
          </div>
        </div>
      </div>
  );
}

export default CardEffectif;