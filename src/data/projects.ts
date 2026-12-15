export interface Project {
  id: string
  name: string
  description: string
  techStack: string[]
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

// TODO: fill in project details
export const PROJECTS: Project[] = []
