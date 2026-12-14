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
}
