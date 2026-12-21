import { useEffect, useState } from 'react';

export interface GitHubPublicStats {
  publicRepos: number;
  followers: number;
  following: number;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
}

export interface CodingStatsResult {
  status: 'unconfigured' | 'loading' | 'loaded' | 'unavailable';
  data: GitHubPublicStats | null;
}

/**
 * Fetches official public GitHub profile data ONLY when a username is configured.
 * Handles rate limits, offline states, and missing usernames gracefully with zero fabricated numbers.
 */
export function useGitHubStats(username: string, enabled: boolean): CodingStatsResult {
  const trimmed = username.trim();
  const [result, setResult] = useState<CodingStatsResult>(() => ({
    status: !enabled || !trimmed ? 'unconfigured' : 'loading',
    data: null,
  }));

  useEffect(() => {
    if (!enabled || !trimmed) {
      setResult({ status: 'unconfigured', data: null });
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    setResult({ status: 'loading', data: null });

    fetch(`https://api.github.com/users/${encodeURIComponent(trimmed)}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as {
          public_repos?: number;
          followers?: number;
          following?: number;
          bio?: string | null;
          avatar_url?: string;
          html_url?: string;
        };
        if (cancelled) return;
        if (typeof json.public_repos !== 'number') {
          setResult({ status: 'unavailable', data: null });
          return;
        }
        setResult({
          status: 'loaded',
          data: {
            publicRepos: json.public_repos,
            followers: json.followers ?? 0,
            following: json.following ?? 0,
            bio: json.bio ?? null,
            avatarUrl: json.avatar_url ?? '',
            htmlUrl: json.html_url ?? `https://github.com/${trimmed}`,
          },
        });
      })
      .catch(() => {
        if (!cancelled) setResult({ status: 'unavailable', data: null });
      });

    return () => {
      clearTimeout(timeout);
      cancelled = true;
      controller.abort();
    };
  }, [trimmed, enabled]);

  return result;
}
