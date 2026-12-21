import {
  Code2,
  BrainCircuit,
  ChartColumn,
  Globe,
  Database,
  Wrench,
  Network,
} from 'lucide-react';
export const skills = [
  [Code2, 'Programming Languages', 'Python, C++, JavaScript', 'Java, C'],
  [
    BrainCircuit,
    'AI & Machine Learning',
    'Scikit-learn, classification, Gemini API',
    'Supervised learning',
  ],
  [ChartColumn, 'Data Science', 'Pandas, Matplotlib', 'NumPy, exploratory analysis'],
  [Globe, 'Web & Backend', 'Flask, FastAPI, Streamlit, HTML, CSS', ''],
  [Database, 'Databases', 'SQLite', 'Database management systems'],
  [
    Wrench,
    'Developer Tools',
    'Git, GitHub, VS Code, Arduino IDE',
    'Jupyter, Google Colab',
  ],
  [
    Network,
    'CS Fundamentals',
    'Object-oriented programming',
    'Operating systems, software engineering',
  ],
] as const;
