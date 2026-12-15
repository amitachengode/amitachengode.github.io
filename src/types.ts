export interface Project {
  id: string
  name: string
  description: string
  functions: string[]
  techStack: string[]
  category: string
  repoUrl: string
  liveUrl: string | null
  featured: boolean
  updatedAt: string
  /** Display status badge, e.g. SHIPPED | WIP | LIVE */
  status?: string
  /** Architecture / engineering notes shown in the expandable detail view */
  notes?: string[]
}
