import Pack from './Pack';
import { drawings } from './drawings';
import { cleanName } from '../constants';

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
