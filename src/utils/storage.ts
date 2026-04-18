import type { Project } from '@/types'

const PROJECTS_KEY = 'portfolio_projects_override'

export function getStoredProjects(): Project[] | null {
  const raw = localStorage.getItem(PROJECTS_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Project[]
  } catch {
    return null
  }
}

export function saveProjects(projects: Project[]): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function clearProjects(): void {
  localStorage.removeItem(PROJECTS_KEY)
}

export function exportProjectsJson(projects: Project[]): void {
  const blob = new Blob(
    [JSON.stringify({ projects }, null, 2)],
    { type: 'application/json' }
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'projects.json'
  a.click()
  URL.revokeObjectURL(url)
}
