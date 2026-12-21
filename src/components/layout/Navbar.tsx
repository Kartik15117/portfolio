import { useRef, useState, useEffect } from 'react';
import { Ellipsis, Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useActiveSection } from '../../hooks/useActiveSection';
import { sections, primary, siteConfig } from '../../data/site';
export function Navbar() {
  const { theme, toggleTheme } = useTheme(),
    active = useActiveSection();
  const [open, set] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (!header.current?.contains(e.target as Node)) set(false);
    }
    const media = matchMedia('(max-width:900px)');
    const reset = () => set(false);
    media.addEventListener('change', reset);
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      media.removeEventListener('change', reset);
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  const current = (id: string) => (active === id ? 'location' : undefined);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          set(false);
          toggle.current?.focus();
        }
      }}
      onClick={(e) => {
        const link = (e.target as Element).closest('a');
        if (link) {
          set(false);
          if (link.hash && link.hash === location.hash)
            document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
        }
      }}
    >
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label="Kartik home">
          <img src="./favicon.svg" width="32" height="32" alt="" />
          Kartik
        </a>
        <nav aria-label="Primary">
          {primary.map((id) => (
            <a key={id} href={'#' + id} aria-current={current(id)}>
              {sections[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="icon" onClick={toggleTheme} aria-label="Switch color theme">
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <a
            className="btn small"
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
          >
            Resume <ArrowUpRight />
          </a>
          <button
            ref={toggle}
            className="icon menu"
            data-section={active}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile"
            onClick={() => set(!open)}
          >
            {open ? (
              <X />
            ) : (
              <>
                <Menu className="mobileIcon" />
                <Ellipsis className="desktopIcon" />
              </>
            )}
          </button>
        </div>
        <nav id="mobile" hidden={!open} aria-label="All sections">
          {Object.entries(sections).map(([id, label]) => (
            <a href={'#' + id} key={id} aria-current={current(id)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
