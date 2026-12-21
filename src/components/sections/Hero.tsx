import { Waves } from '../ui/Waves';
import { Github, Linkedin, Mail, ArrowDown, FileText } from 'lucide-react';
import { profile as p } from '../../data/profile';
import { siteConfig } from '../../data/site';
export function Hero() {
  return (
    <section id="home" tabIndex={-1}>
      <Waves />
      <div className="portrait">
        <img
          src={p.avatarUrl}
          alt="Kartik in a navy suit"
          width="1254"
          height="1254"
          fetchPriority="high"
        />
      </div>
      <h1>
        Hi, I’m <em>{p.name}.</em>
      </h1>
      <div className="pitch">
        <p className="title">
          {p.title.split(' · ')[0]}
          <span className="separator"> · </span>
          <span>{p.title.split(' · ')[1]}</span>
        </p>
        <p>{p.intro}</p>
        <div className="actions">
          <a className="btn fill" href="#projects">
            View My Work <ArrowDown />
          </a>
          <a className="btn" target="_blank" rel="noreferrer" href={siteConfig.resume}>
            <FileText /> View Resume
          </a>
        </div>
        <div className="socials">
          <span className="available">
            <i />
            Open to internships
          </span>
          <a href={p.github} aria-label="GitHub">
            <Github />
          </a>
          <a href={p.linkedin} aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href={p.leetcode} aria-label="LeetCode">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
            >
              <path d="M14 2 4 12q-2 2 0 5l4 4q3 2 6 0l3-3M8 8q4-5 9 1M11 14h10" />
            </svg>
          </a>
          <a href={'mailto:' + p.email} aria-label="Email Kartik">
            <Mail />
          </a>
        </div>
      </div>
    </section>
  );
}
