import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Statement from './components/Statement';
import Forms from './components/Forms';
import Catalogue from './components/Catalogue';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useRefreshOnLoad } from './lib/gsap';

export default function App() {
  const [form, setForm] = useState('all');
  const [query, setQuery] = useState('');
  const [jumps, setJumps] = useState(0);
  useRefreshOnLoad();

  // Scrolls only after the shorter or longer list is on the page.
  useEffect(() => {
    if (jumps > 0) document.getElementById('product').scrollIntoView();
  }, [jumps]);

  const showForm = (id) => {
    setForm(id);
    setQuery('');
    setJumps((n) => n + 1);
  };

  // From far down the list, a new filter starts again at the top of it.
  const filterBy = (id) => {
    setForm(id);
    const top = document.getElementById('product').getBoundingClientRect().top;
    if (top < 0) setJumps((n) => n + 1);
  };

  return (
    <>
      <a className="skip" href="#product">
        Skip to products
      </a>
      <Header />
      <main>
        <Hero />
        <Statement />
        <Forms onShowForm={showForm} />
        <Catalogue form={form} setForm={filterBy} query={query} setQuery={setQuery} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
