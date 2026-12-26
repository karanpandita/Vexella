import logo from '../assets/logo-full.webp';
import { EMAIL, productList, ranges } from '../constants';
import { href } from '../lib/href';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <img src={logo} alt="Vexella Pharmaceuticals" width="189" height="140" loading="lazy" />
          <p>Your health, our commitment</p>
        </div>
        <nav aria-label="Product range">
          <h2>Our range</h2>
          <ul>
            {ranges.map((r) => (
              <li key={r.id}>
                <a href={href(`/range/${r.id}`)}>{r.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li>
              <a href={href('/#about')}>About us</a>
            </li>
            <li>
              <a href={href('/products')}>All {productList.length} products</a>
            </li>
            <li>
              <a href={href('/#contact')}>Contact</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2>Write to us</h2>
          <p>
            <a className="break" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
        </div>
      </div>
      <div className="wrap footer-small">
        <p>
          The information on this site describes our products. It is not medical advice. Ask your
          doctor or pharmacist before you start, stop or change a medicine, and tell them about any
          side effect. You can also report a side effect to the Pharmacovigilance Programme of India.
        </p>
        <p>© Vexella Pharmaceuticals Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
