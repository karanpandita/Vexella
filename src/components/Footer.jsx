import logo from '../assets/logo-full.webp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <img src={logo} alt="Vexella Pharmaceuticals" width="189" height="140" loading="lazy" />
          <p className="tagline">Your health, our commitment</p>
        </div>
        <nav aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#product">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="wrap footer-small">
        <p>
          This site describes our products. It is not medical advice. Use a prescription medicine
          only as your doctor tells you.
        </p>
        <p>© {new Date().getFullYear()} Vexella Pharmaceuticals Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
