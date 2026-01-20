import './Footer.css'
import Logo from '../logo/Logo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="brand-inline">
          <Logo size={22} />
          <strong>PRAXICALL</strong>
        </div>
        <nav aria-label="Pied de page">
          <a href="#">Mentions légales</a>
          <a href="#">Vie privée</a>
          <a href="#">Contact</a>
        </nav>
        <small>v0.1 • Prototype communautaire • © {new Date().getFullYear()}</small>
      </div>
    </footer>
  );
}

export default Footer;