import { StrictMode, useEffect, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { findPage, home, pages } from './pages';
import { fromHash, href } from './lib/href';

const root = document.getElementById('root');

// The private preview has no server, so it changes pages itself.
function Preview() {
  const read = () => {
    const wanted = fromHash(window.location.hash);
    return pages.find((p) => p.path !== '/' && href(p.path) === `#page${wanted}`) ?? home;
  };
  const [page, setPage] = useState(read);

  useEffect(() => {
    const onHash = () => window.location.hash !== '#main' && setPage(read);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = page.title;
    const id = window.location.hash.slice(1);
    const target = id.startsWith('page') ? null : id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  return <App key={page.path} page={page} />;
}

if (import.meta.env.VITE_PREVIEW === '1') {
  createRoot(root).render(<Preview />);
} else if (root.dataset.path) {
  hydrateRoot(
    root,
    <StrictMode>
      <App page={findPage(root.dataset.path)} />
    </StrictMode>,
  );
} else {
  // `npm run dev` has no ready-made HTML.
  const path = window.location.pathname.replace(/(.)\/$/, '$1');
  createRoot(root).render(
    <StrictMode>
      <App page={findPage(path)} />
    </StrictMode>,
  );
}
