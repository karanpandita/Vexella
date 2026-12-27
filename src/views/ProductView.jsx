import Card from '../components/Card';
import CopyEmail from '../components/CopyEmail';
import Crumbs from '../components/Crumbs';
import Tile from '../components/Tile';
import { cleanName, EMAIL, forms, inRange, productList } from '../constants';

export default function ProductView({ id }) {
  const p = productList.find((x) => x.id === id);
  const name = cleanName(p);
  const form = forms.find((f) => f.id === p.form)?.one;
  const others = inRange(p.range).filter((x) => x !== p);
  // Starts after this product, so that every product gets linked from somewhere.
  const at = inRange(p.range).indexOf(p);
  const related = [...others.slice(at), ...others.slice(0, at)].slice(0, 4);

  const facts = [
    ['Active ingredients', p.actives.join(', ')],
    ['Composition', p.composition],
    ['Form', form],
    ['On the pack', p.onPack],
    ['Supply', p.rx && 'Sold only on a doctor’s prescription'],
    ['Company', !p.otherMaker && 'Vexella Pharmaceuticals'],
  ].filter(([, value]) => value);

  return (
    <article className="wrap page">
      <Crumbs steps={[['Product list', '/products']]} here={name} />
      <div className="product">
        <Tile product={p} sizes="(min-width: 900px) 560px, 92vw" eager />
        <div>
          <h1>
            {name.split(' ').flatMap((word, i) => [
              i > 0 && ' ',
              // keeps a name such as CLINRON-600 on one line
              <span key={i} className="whitespace-nowrap">
                {word}
              </span>,
            ])}
          </h1>
          <p className="lead">{p.kind}</p>
          {p.about && <p className="product-about">{p.about}</p>}
          {p.warning && <p className="warning">{p.warning}</p>}
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <a
              className="button"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${name}`)}`}
            >
              Enquire about this product
            </a>
            <CopyEmail />
          </div>
          <p className="note">
            Write to {EMAIL} with the strength and the quantity you need. For questions about taking
            this product, ask your doctor or pharmacist, and tell them about any side effect. You
            can also report a side effect to the Pharmacovigilance Programme of India.
          </p>
        </div>
      </div>

      <section className="related" aria-labelledby="related">
        <h2 id="related">More products</h2>
        <ul className="cards">
          {related.map((x) => (
            <Card key={x.id} product={x} />
          ))}
        </ul>
      </section>
    </article>
  );
}
