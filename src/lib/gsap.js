import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

// Every animation runs only for people who have not asked for reduced motion.
const MOTION_OK = '(prefers-reduced-motion: no-preference)';

// Runs `setup(section)` inside gsap.matchMedia, scoped to one section,
// and undoes everything it did when the section goes away.
// `query` can add a condition, such as a minimum height for a pinned scene.
export function useMotion(setup, query = '') {
  const ref = useRef(null);
  const latest = useRef(setup);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref.current);
    mm.add(MOTION_OK + (query && ` and ${query}`), () => latest.current(ref.current));
    return () => mm.revert();
  }, [query]);

  return ref;
}

// Web fonts and photos change heights after the first paint, so measure again.
export function useRefreshOnLoad() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);
}
