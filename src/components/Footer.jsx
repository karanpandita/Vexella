import mark from '../assets/logo-mark.webp';

// The sign-off. On the home page it joins the contact panel above it into one card.
export default function Footer({ onHome }) {
  return (
    <footer className="footer" data-joined={onHome || undefined}>
      <div className="wrap">
        <div className="footer-panel">
          <div className="footer-sign">
            <span className="footer-mark">
              <img src={mark} alt="" width="240" height="199" loading="lazy" decoding="async" />
            </span>
            <p className="footer-name">
              Vexella <span>Pharmaceuticals</span>
            </p>
            <p className="footer-line">Your health, our commitment</p>
          </div>
          <div className="footer-small">
            <p>
              For information only. Always ask your doctor or pharmacist before taking a medicine.
            </p>
            <p>
              © 2027 Vexella Pharmaceuticals.{' '}
              <span className="whitespace-nowrap">All rights reserved.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
