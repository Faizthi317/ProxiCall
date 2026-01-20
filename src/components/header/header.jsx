import './header.css'
import Logo from '../logo/Logo';

const Header = () => {
  return (
    <header className="header" aria-label="Barre de navigation principale">
      <a className="skiplink" href="#main">Aller au contenu</a>
      <div className="container nav">
        <div className="brand">
          <Logo />
          <span className="brand-name" aria-label="PraxiCall">PRAXICALL</span>
        </div>
        <nav aria-label="Navigation">
          <ul className="menu">
            <li><a href="#features">Fonctionnalités</a></li>
            <li><a href="#roadmap">Roadmap</a></li>
            <li><a href="#team">Équipe</a></li>
            <li><a href="#join" className="btn btn-outline">Rejoindre</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;