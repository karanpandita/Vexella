import { href } from '../lib/href';

export default function Missing() {
  return (
    <div className="wrap page">
      <h1>We can’t find that page</h1>
      <p className="lead">The address may have changed. The product list has every Vexella product.</p>
      <p className="actions">
        <a className="button" href={href('/products')}>
          Open the product list
        </a>
      </p>
    </div>
  );
}
