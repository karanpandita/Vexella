import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { notFound, pages, SITE, COMPANY } from './pages';

export const render = (page) =>
  renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
