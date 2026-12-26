import Tile from './Tile';
import { cleanName } from '../constants';
import { href } from '../lib/href';

export default function Card({ product: p }) {
  return (
    <li className="card">
      <a href={href(`/products/${p.slug}`)}>
        <Tile product={p} sizes="(min-width: 700px) 300px, 130px" />
        <span className="card-text">
          <span className="card-name">{cleanName(p)}</span>
          <span className="card-kind">{p.kind}</span>
          {(p.composition || p.onPack) && (
            <span className="card-made">{p.composition || p.onPack}</span>
          )}
          {p.rx && <span className="card-rx">Prescription medicine</span>}
          {p.warning && <span className="card-warning">{p.warning}</span>}
        </span>
      </a>
    </li>
  );
}
