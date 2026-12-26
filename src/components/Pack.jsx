import { packSrcSet, packUrl } from '../constants';

export default function Pack({ pack, sizes = '260px', alt = '', eager = false }) {
  return (
    <img
      src={packUrl(pack, true)}
      srcSet={packSrcSet(pack)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  );
}
