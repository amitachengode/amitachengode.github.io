export interface ExperienceEntry {
  period: string
  role: string
  org: string
  summary: string
  status?: 'ACTIVE' | 'COMPLETED' | 'WIP'
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: '2026',
    role: 'Content Lead',
    org: 'NeuraCET',
    summary: 'Content Lead at Applied AI/ML club',
    status: 'ACTIVE',
  },
]

export const ACADEMIC: ExperienceEntry[] = [
  {
    period: '2025',
    role: 'CSE (B Tech)',
    org: 'College of Engineering Trivandrum',
    summary:
      'Pursuing B.Tech in Computer Science and Engineering with a focus on applied AI and machine learning systems.',
    status: 'ACTIVE',
  },
]
