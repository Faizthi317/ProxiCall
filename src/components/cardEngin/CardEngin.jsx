import './cardEngin.css'

const CardEngin = () =>  {
  return (
    <section className="hero container" id="main">
      <p className="badge">Projet communautaire • Multi-secours serveur • jeux vidéo</p>
      <h1 className="title">La plateforme web pour gérer <span className="highlight">départs</span>, <span className="highlight">engins</span> et <span className="highlight">effectifs</span></h1>
      <p className="subtitle">
        PraxiCall centralise l’alerte, la préparation des départs vos et le suivi des moyens – accessible depuis un simple navigateur et sans installation !
      </p>
      <div className="cta">
        <a href="#features" className="btn btn-primary" aria-label="Découvrir les fonctionnalités">Découvrir</a>
        <a href="#join" className="btn btn-ghost" aria-label="Rejoindre le projet">Rejoindre le projet</a>
      </div>
      <div className="hero-card" role="img" aria-label="Aperçu du tableau de bord PraxiCall">
        <div className="grid-demo">
          <div className="cell">
            <span className="k-dot k-green" aria-hidden="true"></span>
            FPT-01 — Disponible
          </div>
          <div className="cell">
            <span className="k-dot k-amber" aria-hidden="true"></span>
            VSAV-02 — En intervention (03:12)
          </div>
          <div className="cell">
            <span className="k-dot k-red" aria-hidden="true"></span>
            VLCG-01 — Indispo
          </div>
        </div>
      </div>
    </section>
  );
}

export default CardEngin;