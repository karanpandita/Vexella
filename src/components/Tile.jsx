import Pack from './Pack';
import { cleanName } from '../constants';

// Simple drawings for products that have no pack photo yet.
const drawings = {
  capsule: (
    <g transform="rotate(-38 60 60)">
      <rect x="16" y="42" width="88" height="36" rx="18" fill="#fff" />
      <path d="M60 42h26a18 18 0 0 1 0 36H60z" fill="#f6a02c" />
      <path d="M32 51h20" stroke="#04304b" strokeOpacity=".16" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  tablet: (
    <g>
      <rect x="20" y="22" width="80" height="76" rx="9" fill="#fff" />
      {[38, 60, 82].flatMap((x) =>
        [44, 76].map((y) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="9.5" fill="#1fb6c9" />
            <path d={`M${x - 6} ${y}h12`} stroke="#04304b" strokeOpacity=".35" strokeWidth="2" />
          </g>
        )),
      )}
    </g>
  ),
  liquid: (
    <g>
      <rect x="46" y="12" width="28" height="18" rx="4" fill="#fff" />
      <path
        d="M49 30h22v8c0 6 13 10 13 22v40a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V60c0-12 13-16 13-22z"
        fill="#c8232c"
      />
      <rect x="36" y="64" width="48" height="28" fill="#fff" />
    </g>
  ),
  powder: (
    <g>
      <rect x="32" y="16" width="56" height="14" rx="4" fill="#04304b" />
      <rect x="28" y="30" width="64" height="76" rx="9" fill="#fff" />
      <rect x="28" y="50" width="64" height="34" fill="#1fb6c9" />
    </g>
  ),
  none: (
    <g>
      <path d="M22 42 60 26l38 16v44L60 102 22 86z" fill="#fff" />
      <path
        d="M22 42 60 58l38-16M60 58v44"
        stroke="#04304b"
        strokeOpacity=".25"
        strokeWidth="2.5"
        fill="none"
      />
    </g>
  ),
};

export default function Tile({ product, sizes, eager }) {
  const form = product.form ?? 'none';
  return (
    <span className="tile" data-framed={product.framed}>
      {product.pack ? (
        <Pack pack={product.pack} sizes={sizes} alt={`${cleanName(product)} pack`} eager={eager} />
      ) : (
        <>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            {drawings[form]}
          </svg>
          <span className="tile-note">No pack photo yet</span>
        </>
      )}
    </span>
  );
}
