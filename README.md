# PraxiCall Frontend

PraxiCall est une application web moderne développée avec React et Vite, destinée à la gestion d'effectifs, d'engins et d'activités pour les équipes d'intervention des sapeurs pompiers.

PraxiCall is a modern web application developed with React and Vite, designed for managing personnel, equipment and activities for fire brigade intervention teams.

## 🚀 Fonctionnalités principales
- Tableau de bord interactif avec KPIs
- Gestion des effectifs et des départs
- Suivi des engins et de leur disponibilité
- Filtres avancés pour la recherche
- Roadmap et fonctionnalités à venir

## 📁 Structure du projet
```
frontPraxiCall/
├── public/                # Fichiers statiques
├── src/
│   ├── assets/            # Images et ressources
│   ├── components/        # Composants réutilisables (cartes, header, footer...)
│   ├── pages/             # Pages principales (dashboard, home...)
│   └── MockData.js        # Données de test
├── App.jsx                # Composant racine
├── main.jsx               # Point d'entrée
├── index.html             # Fichier HTML principal
├── package.json           # Dépendances et scripts
├── vite.config.js         # Configuration Vite
└── README.md              # Ce fichier
```

## ⚙️ Installation & Lancement

1. **Cloner le dépôt**
	```bash
	git clone https://github.com/Faizthi317/ProxiCall.git
	cd frontPraxiCall
	```
2. **Installer les dépendances**
	```bash
	npm install
	```
3. **Lancer le serveur de développement**
	```bash
	npm run dev
	```
4. Accéder à l'application sur [http://localhost:5173](http://localhost:5173)

## 🛠️ Scripts utiles
- `npm run dev` : Démarre le serveur de développement
- `npm run build` : Build de production
- `npm run preview` : Prévisualisation du build

## 📦 Dépendances principales
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)

## ✨ Contribution
Les contributions sont les bienvenues !
1. Forkez le projet
2. Créez une branche (`git checkout -b feature/ma-feature`)
3. Commitez vos changements (`git commit -am 'feat: nouvelle fonctionnalité'`)
4. Poussez la branche (`git push origin feature/ma-feature`)
5. Ouvrez une Pull Request

---

**PraxiCall** – Gestion d'effectifs et d'engins simplifiée.
