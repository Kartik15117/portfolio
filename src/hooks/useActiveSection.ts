import { useEffect, useState } from 'react';
import { sections } from '../data/site';
export function useActiveSection() {
  const [active, set] = useState('home');
  useEffect(() => {
    const nodes = Object.keys(sections).map((id) => document.getElementById(id)!);
    function update() {
      const last =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const target = nodes.find((n) => '#' + n.id === location.hash);
      const current = nodes.filter((n) => n.getBoundingClientRect().top <= 114).pop();
      set(
        last
          ? target &&
            target.getBoundingClientRect().top >= 65 &&
            target.getBoundingClientRect().top < innerHeight
            ? target.id
            : 'contact'
          : current?.id || 'home',
      );
    }
    function jump() {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.focus({ preventScroll: true });
        el.scrollIntoView({ behavior: 'instant' });
      }
      update();
    }
    jump();
    let mounted = true;
    void document.fonts.ready.then(() => {
      if (mounted && location.hash) jump();
    });
    window.addEventListener('hashchange', jump);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      mounted = false;
      window.removeEventListener('hashchange', jump);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
}
