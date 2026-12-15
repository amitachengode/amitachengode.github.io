export interface SkillGroup {
  title: string
  primary: string[]
  secondary: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    primary: ['Python', 'JavaScript', 'TypeScript'],
    secondary: ['SQL', 'GDScript', 'Bash'],
  },
  {
    title: 'AI & Workflows',
    primary: ['RAG pipelines', 'LLM APIs', 'Agentic workflows'],
    secondary: ['Embeddings', 'Prompt engineering', 'Evaluation'],
  },
  {
    title: 'Systems & Infra',
    primary: ['Git', 'Linux', 'Docker'],
    secondary: ['CI/CD', 'REST APIs', 'SQLite'],
  },
  {
    title: 'UI & Tooling',
    primary: ['React', 'Vite', 'Tailwind CSS'],
    secondary: ['Figma', 'Node.js', 'VS Code'],
  },
]
