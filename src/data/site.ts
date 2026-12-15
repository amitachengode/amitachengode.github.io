export interface NavSection {
  id: string
  path: string
  label: string
  index: string
}

export interface StackGroup {
  title: string
  primary: string[]
  secondary: string[]
}

export interface ExperienceEntry {
  period: string
  role: string
  org: string
  summary: string
  status: 'ACTIVE' | 'SHIPPED' | 'WIP' | 'COMPLETED'
}

export interface ContactLink {
  label: string
  href: string
  external?: boolean
}

export const PROFILE = {
  name: 'Amit A Chengode',
  handle: 'amitachengode',
  summary:
    'Student engineer focused on applied AI — machine learning, LLM tooling, and agentic systems. I design, build, and ship projects end to end.',
  location: 'Kerala, India',
  email: 'amitachengode@gmail.com',
  github: 'https://github.com/amitachengode',
  resume: null as string | null,
}

export const SECTIONS: NavSection[] = [
  { id: 'identity', path: '~/identity', label: 'IDENTITY', index: '01' },
  { id: 'projects', path: '~/projects', label: 'PROJECTS', index: '02' },
  { id: 'stack', path: '~/stack', label: 'STACK', index: '03' },
  { id: 'experience', path: '~/experience', label: 'EXPERIENCE', index: '04' },
  { id: 'contact', path: '~/contact', label: 'CONTACT', index: '05' },
]

export const STACK: StackGroup[] = [
  {
    title: 'Languages',
    primary: ['Python', 'TypeScript', 'JavaScript'],
    secondary: ['Java', 'GDScript', 'HTML', 'CSS'],
  },
  {
    title: 'Systems & Infra',
    primary: ['Git', 'GitHub', 'Linux'],
    secondary: ['JDBC', 'SQLite', 'JSON', 'REST APIs'],
  },
  {
    title: 'AI & Workflows',
    primary: ['LLM tooling', 'RAG', 'ChromaDB', 'Gemini API'],
    secondary: ['sentence-transformers', 'BM25', 'PyPDF'],
  },
  {
    title: 'UI & Tooling',
    primary: ['Streamlit', 'CustomTkinter', 'React', 'Vite'],
    secondary: ['Tauri', 'Tailwind CSS', 'uv / pip'],
  },
]

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: '2025 —',
    role: 'Independent engineering',
    org: 'Personal projects',
    summary:
      'Designing and shipping applied-AI and desktop projects: a RAG syllabus assistant, an in-memory PDF toolkit, and Python desktop utilities.',
    status: 'ACTIVE',
  },
  {
    period: 'TODO',
    role: 'TODO: add role',
    org: 'TODO: add org',
    summary: 'TODO: add impact summary.',
    status: 'WIP',
  },
]

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'GitHub', href: PROFILE.github, external: true },
  { label: 'Email', href: `mailto:${PROFILE.email}` },
]
