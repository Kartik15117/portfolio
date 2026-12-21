import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/projects';
import { ProjectModal } from '../ui/ProjectModal';
import type { ProjectItem } from '../../types/portfolio';
export function Projects() {
  const [selected, set] = useState<ProjectItem | null>(null);
  return (
    <section tabIndex={-1} id="projects">
      <div className="heading">
        <h2>
          Featured <em>Projects</em>
        </h2>
        <a href="https://github.com/Kartik15117?tab=repositories">
          View GitHub <ArrowUpRight />
        </a>
      </div>
      {projects.map((p) => (
        <article key={p.title}>
          <button
            className="preview"
            aria-label={
              (p.images[0][0].endsWith('.svg') ? 'Conceptual diagram for ' : 'Explore ') +
              p.title
            }
            onClick={() => set(p)}
          >
            <img
              loading="lazy"
              src={'./projects/' + p.images[0][0]}
              alt={p.images[0][1]}
            />
            {p.images[0][0].endsWith('.svg') && <small>Conceptual diagram</small>}
          </button>
          <div>
            <div className="category">{p.category}</div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.note && <small>{p.note}</small>}
            <div className="tags">
              {p.stack.slice(0, 4).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="flex gap-6">
              <button className="link" onClick={() => set(p)}>
                Case study <ArrowUpRight />
              </button>
              {p.github && (
                <a href={p.github}>
                  <Github /> Code
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
      {selected && <ProjectModal project={selected} dismiss={() => set(null)} />}
    </section>
  );
}
