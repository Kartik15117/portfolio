export type ThemeMode = 'light' | 'dark';
export interface ProjectItem {
  title: string;
  category: string;
  summary: string;
  images: [string, string][];
  stack: string[];
  problem: string;
  implementation: string;
  challenge: string;
  result: string;
  note?: string;
  github?: string;
  demo?: string;
}
