import { Download, ArrowUpRight } from 'lucide-react';
import { siteConfig as s } from '../../data/site';
export function ResumeSection() {
  return (
    <div className="actions">
      <a className="btn fill" href={s.resume} target="_blank" rel="noreferrer">
        View Resume <ArrowUpRight />
      </a>
      <a className="btn" href={s.resume} download>
        Download Resume <Download />
      </a>
    </div>
  );
}
