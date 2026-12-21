import { ArrowUpRight, Github, Code2 } from 'lucide-react';
import { profile as p, stats } from '../../data/profile';
import { useGitHubStats } from '../../hooks/useCodingStats';
export function CodingProfiles() {
  const { data } = useGitHubStats('Kartik15117', true);
  return (
    <div>
      <div className="actions">
        <a className="btn" href={p.github}>
          <Github /> GitHub {data && ' · ' + data.publicRepos + ' public repos'}
        </a>
        <a className="btn" href={p.leetcode}>
          <Code2 /> LeetCode
        </a>
        <a href={p.solutions}>
          LeetCode solutions <ArrowUpRight />
        </a>
      </div>
      {stats.map((s) => (
        <a key={s.label} href={s.source}>
          {s.label} · Updated {s.updated}
        </a>
      ))}
    </div>
  );
}
