import Header from './components/Header';
import Footer from './components/Footer';
import Home from './views/Home';
import Missing from './views/Missing';
import ProductList from './views/ProductList';
import ProductView from './views/ProductView';
import RangeView from './views/RangeView';
import { useRefreshOnLoad } from './lib/gsap';

const views = {
  home: Home,
  table: ProductList,
  range: RangeView,
  product: ProductView,
  missing: Missing,
};

export default function App({ page }) {
  useRefreshOnLoad();
  const View = views[page.view];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header onHome={page.view === 'home'} />
      <main id="main">
        <View id={page.id} />
      </main>
      <Footer />
    </>
  );
}
