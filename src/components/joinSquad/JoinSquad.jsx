import './JoinSquad.css'

const JoinSquad = () => {
  return (
    <>
        <section className="section container" id="team" aria-labelledby="team-title">
        <h2 id="team-title">Nous recrutons pour le projet !</h2>
        <p className="section-text">
            Projet ouvert : Community Managers, UX/UI (Figma), Développeurs Full-stack, Bêta-testeurs, Recruteur.  
            Tous les contributeurs seront cités sur le site.
        </p>
        <div className="cta">
            <a href="#join" className="btn btn-outline">Je souhaite participer</a>
            <a href="#" className="btn btn-outline">Lire la charte</a>
        </div>
        </section>
        <section id="join" className="section container join">
            <h2>Comment nous rejoindre ?</h2>
            <p>Rejoignez le Discord, présentez-vous et indiquez le rôle souhaité. On vous intègre au board du projet.</p>
            <a className="btn btn-primary" href="#" aria-label="Rejoindre le Discord">Rejoindre le Discord</a>
        </section>
    </>
  );
}

export default JoinSquad;