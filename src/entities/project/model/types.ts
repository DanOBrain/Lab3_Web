export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
}

export type ProjectsList = Project[]