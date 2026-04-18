export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tags: string[]
  category: 'web' | 'extension' | 'tool' | 'other'
  desktopImage: string
  mobileImage: string
  liveUrl: string
  githubUrl: string
  featured: boolean
  order: number
  createdAt: string
}

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics: string[]
}
