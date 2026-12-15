export interface ExperienceEntry {
  period: string
  role: string
  org: string
  summary: string
  status?: 'ACTIVE' | 'COMPLETED' | 'WIP'
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: '2023 —',
    role: 'Co-founder',
    org: 'NeuraCET',
    summary:
      'TODO: add details — AI/ML and agentic-AI student club.',
    status: 'ACTIVE',
  },
]

export const ACADEMIC: ExperienceEntry[] = [
  {
    period: '2023 —',
    role: 'B.Tech, Computer Science',
    org: 'TODO: institution',
    summary: 'TODO: add education details.',
    status: 'ACTIVE',
  },
]
