import { useEffect, useState } from 'react';
import About from '../components/About';
import Catalogue from '../components/Catalogue';
import Contact from '../components/Contact';
import Hero from '../components/Hero';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [jumps, setJumps] = useState(0);

  // Scrolls only after the shorter or longer list is on the page.
  useEffect(() => {
    if (jumps > 0) document.getElementById('product').scrollIntoView();
  }, [jumps]);

  // From far down the list, a new filter starts again at the top of it.
  const filterBy = (id) => {
    setFilter(id);
    const top = document.getElementById('product').getBoundingClientRect().top;
    if (top < 0) setJumps((n) => n + 1);
  };

  return (
    <>
      <Hero />
      <About />
      <Catalogue filter={filter} setFilter={filterBy} query={query} setQuery={setQuery} />
      <Contact />
    </>
  );
}
