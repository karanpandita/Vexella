import Card from '../components/Card';
import Crumbs from '../components/Crumbs';
import { inRange, ranges } from '../constants';
import { href } from '../lib/href';

export default function RangeView({ id }) {
  const range = ranges.find((r) => r.id === id);
  return (
    <div className="wrap page">
      <Crumbs here={range.label} />
      <h1>{range.label}</h1>
      <p className="lead">{range.text}</p>
      <ul className="cards">
        {inRange(id).map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </ul>
      <section className="related" aria-labelledby="other">
        <h2 id="other">Other ranges</h2>
        <ul className="range-links">
          {ranges
            .filter((r) => r !== range)
            .map((r) => (
              <li key={r.id}>
                <a href={href(`/range/${r.id}`)}>{r.label}</a>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
