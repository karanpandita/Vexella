import Pack from './Pack';
import { drawings } from './drawings';
import { cleanName, designSrcSet, designUrl } from '../constants';

export default function Tile({ product, sizes, eager }) {
  const form = product.form ?? 'none';
  let picture = (
    <>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        {drawings[form]}
      </svg>
      <span className="tile-note">No pack photo yet</span>
    </>
  );
  if (product.pack) {
    picture = (
      <Pack pack={product.pack} sizes={sizes} alt={`${cleanName(product)} pack`} eager={eager} />
    );
  } else if (product.designed) {
    picture = (
      <>
        <Pack
          src={designUrl(product.slug)}
          srcSet={designSrcSet(product.slug)}
          sizes={sizes}
          alt={`${cleanName(product)}, drawing of a pack`}
          eager={eager}
        />
        <span className="tile-note">Actual pack may differ</span>
      </>
    );
  }
  return (
    <span className="tile" data-framed={product.framed} data-designed={product.designed || undefined}>
      {picture}
    </span>
  );
}
