import { sections } from '../../data/site';
import { ArrowUp } from 'lucide-react';
export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center gap-5">
      <span>© {new Date().getFullYear()} Kartik</span>
      {Object.entries(sections)
        .slice(5, 9)
        .map(([id, label]) => (
          <a key={id} href={'#' + id}>
            {label}
          </a>
        ))}
      <a className="ml-auto" href="#home">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
