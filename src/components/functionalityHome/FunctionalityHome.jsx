import './FunctionalityHome.css'

const FunctionalityHome = () => {
  const items = [
    {
      icon: '🔔',
      title: 'Messages de départ',
      text: 'Diffusion en temps réel, historisation et niveaux de visibilité.',
    },
    {
      icon: '🚐',
      title: 'Gestion des engins',
      text: 'Disponibilité, départs, statuts et affectations par intervention.',
    },
    {
      icon: '👥',
      title: 'Effectifs & rôles',
      text: 'Présence, indispos, compétences — intervenant, chef, admin.',
    },
    {
      icon: '🌐',
      title: 'Multi-secours',
      text: 'Pompiers, police, SMUR… un socle neutre et institutionnel.',
    },
    {
      icon: '🔐',
      title: 'Sécurité & RGPD',
      text: 'RBAC, journaux d’audit, minimisation des données, hébergement UE.',
    },
    {
      icon: '⚡',
      title: 'Temps réel',
      text: 'WebSocket/SSE, auto-refresh, résilience réseau.',
    },
  ];
  return (
    <section className="section container" id="features" aria-labelledby="features-title">
      <h2 id="features-title">Fonctionnalités clés</h2>
      <div className="features">
        {items.map((it) => (
          <article className="feature" key={it.title}>
            <div className="feature-icon" aria-hidden="true">{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FunctionalityHome;