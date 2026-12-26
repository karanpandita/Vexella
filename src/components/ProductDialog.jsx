import { useEffect, useRef } from 'react';
import CopyEmail from './CopyEmail';
import Tile from './Tile';
import { EMAIL, forms } from '../constants';

export default function ProductDialog({ product, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (product && !ref.current.open) ref.current.showModal();
    document.documentElement.classList.toggle('is-locked', Boolean(product));
    return () => document.documentElement.classList.remove('is-locked');
  }, [product]);

  const form = forms.find((f) => f.id === product?.form);
  const name = product?.name.replace(/\s+/g, ' ').trim();

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-name"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {product && (
        <div className="dialog-body">
          <Tile product={product} sizes="(min-width: 760px) 460px, 90vw" />
          <div className="dialog-text">
            <div>
              <h3 id="dialog-name">{name}</h3>
              <p className="dialog-kind">{product.kind}</p>
              {product.warning && <p className="dialog-warning">{product.warning}</p>}
            </div>
            <dl>
              {product.composition && (
                <div>
                  <dt>Composition</dt>
                  <dd>{product.composition}</dd>
                </div>
              )}
              {form && (
                <div>
                  <dt>Form</dt>
                  <dd>{form.label}</dd>
                </div>
              )}
              {product.onPack && (
                <div>
                  <dt>On the pack</dt>
                  <dd>{product.onPack}</dd>
                </div>
              )}
              {product.rx && (
                <div>
                  <dt>Supply</dt>
                  <dd>Prescription medicine</dd>
                </div>
              )}
              <div>
                <dt>Email</dt>
                <dd className="break">{EMAIL}</dd>
              </div>
            </dl>
            <div className="actions">
              <a
                className="button"
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${name}`)}`}
              >
                Ask about this product
              </a>
              <CopyEmail />
            </div>
          </div>
          <button type="button" className="dialog-close" onClick={() => ref.current.close()}>
            Close
          </button>
        </div>
      )}
    </dialog>
  );
}
