import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Github, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
function valid(url?: string) {
  try {
    return !!url && new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}
export function ProjectModal({
  project: p,
  dismiss,
}: {
  project: ProjectItem;
  dismiss: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  useLayoutEffect(() => {
    const d = ref.current!;
    const trigger = document.activeElement as HTMLElement;
    d.showModal();
    return () => {
      d.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  const [file, alt] = p.images[index];
  return (
    <dialog
      ref={ref}
      aria-labelledby="case"
      onCancel={dismiss}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
    >
      <div>
        <div className="heading">
          <h2 id="case">{p.title}</h2>
          <button className="icon" aria-label="Close case study" onClick={dismiss}>
            <X />
          </button>
        </div>
        <a href={'./projects/' + file} target="_blank" rel="noreferrer">
          <motion.img
            key={file}
            initial={{ y: 5 }}
            animate={{ y: 0 }}
            src={'./projects/' + file}
            alt={alt}
          />
        </a>
        <div className="flex flex-wrap gap-4">
          {p.images.map(([, caption], i) =>
            p.images.length > 1 ? (
              <button key={caption} aria-pressed={index === i} onClick={() => set(i)}>
                {caption.replace('CareerMind ', '')}
              </button>
            ) : (
              <small key={caption}>{caption}</small>
            ),
          )}
        </div>
        <div className="tags">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {[
          ['Problem', p.problem],
          ['What I built', p.implementation],
          ['Technical challenge', p.challenge],
          ['Outcome', p.result],
        ].map(([label, value]) => (
          <div key={label}>
            <h3>{label}</h3>
            <p>{value}</p>
          </div>
        ))}
        {p.note && <p>{p.note}</p>}
        <div className="actions">
          {valid(p.github) && (
            <a className="btn" href={p.github}>
              <Github /> Source code
            </a>
          )}
          {valid(p.demo) && (
            <a className="btn" href={p.demo}>
              Live demo <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
