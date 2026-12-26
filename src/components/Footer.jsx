import logo from '../assets/logo-full.webp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <img src={logo} alt="Vexella Pharmaceuticals" width="189" height="140" loading="lazy" />
        <nav aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#product">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <p>© {new Date().getFullYear()} Vexella Pharmaceuticals Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
