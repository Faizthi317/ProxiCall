import './Roadmap.css'

import { useEffect, useState } from "react";

const STEPS = [
  "Register",
  "Connexion",
  "Créer une organisation (SDIS, CODIS, CORG, TN, SMUR…)",
  "Ajouter des engins",
  "Ajouter des effectifs",
  "Configurer les messages de départ",
  "Gérer les rôles et droits",
  "Inviter des membres",
  "Activer les notifications",
  "Pilote interne",
];

const STORAGE_KEY = "praxicall_progress_v1";

export default function Roadmap() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setCurrent(parseInt(saved, 10));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, current.toString());
  }, [current]);

  const pct = Math.round(((current + 1) / STEPS.length) * 100);

  const nextStep = () => {
    if (current < STEPS.length - 1) setCurrent(current + 1);
  };
  const reset = () => setCurrent(0);

  return (
    <section className="section container" id="roadmap">
      <div className="join"> {/* on réutilise le style encadré */}
        <h2>Parcours utilisateur</h2>

        {/* Barre de progression */}
        <div className="gauge" style={{ margin: "1rem 0" }}>
          <div className="gauge-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="muted">
          Étape {current + 1}/{STEPS.length} — {pct}% complété
        </p>

        {/* Étape courante */}
        <div style={{ marginTop: "1.5rem" }}>
          <h3>{STEPS[current]}</h3>
          <p className="muted">
            {current === 0 && "Crée ton compte pour commencer."}
            {current === 1 && "Connecte-toi à ton espace PraxiCall."}
            {current === 2 && "Déclare ton organisation (SDIS, CODIS, SMUR, etc.)."}
            {current === 3 && "Ajoute tes premiers engins avec leur type et statut."}
            {current === 4 && "Ajoute les effectifs et leurs rôles."}
            {current === 5 && "Configure le format et la diffusion des messages de départ."}
            {current === 6 && "Attribue les rôles (Admin, Chef, Intervenant…)."}
            {current === 7 && "Invite tes collègues dans l’organisation."}
            {current === 8 && "Active les notifications (PWA, mail, etc.)."}
            {current === 9 && "Lance un pilote et teste la plateforme en réel."}
          </p>

          <div className="cta" style={{ marginTop: "1rem" }}>
            {current < STEPS.length - 1 ? (
              <button className="btn btn-primary" onClick={nextStep}>
                Étape suivante →
              </button>
            ) : (
              <button className="btn btn-outline" onClick={reset}>
                Recommencer
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
