import Crumbs from '../components/Crumbs';
import { cleanName, forms, productList } from '../constants';
import { href } from '../lib/href';

const sorted = [...productList].sort((a, b) => cleanName(a).localeCompare(cleanName(b), 'en'));

export default function ProductList() {
  return (
    <div className="wrap page">
      <Crumbs here="Product list" />
      <h1>Product list</h1>
      <p className="lead">
        All {sorted.length} Vexella Pharmaceuticals products from A to Z, with their composition.
      </p>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Composition</th>
            <th scope="col">Class</th>
            <th scope="col">Form</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((p) => (
            <tr key={p.id}>
              <th scope="row">
                <a href={href(`/products/${p.slug}`)}>{cleanName(p)}</a>
              </th>
              <td>{p.composition || p.onPack}</td>
              <td>{p.kind}</td>
              <td>{forms.find((f) => f.id === p.form)?.label ?? 'Ask us'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
