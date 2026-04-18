import { useState, useEffect, useCallback } from 'react'
import type { Project } from '@/types'
import { getStoredProjects, saveProjects, exportProjectsJson } from '@/utils/storage'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const stored = getStoredProjects()
    if (stored) {
      setProjects(stored)
      setLoading(false)
      return
    }
    fetch('/data/projects.json')
      .then((r) => r.json())
      .then((data) => {
        setProjects(data.projects as Project[])
        setLoading(false)
      })
      .catch(() => {
        setError('Erro ao carregar projetos.')
        setLoading(false)
      })
  }, [])

  const saveProject = useCallback((project: Project) => {
    setProjects((prev) => {
      const exists = prev.find((p) => p.id === project.id)
      const updated = exists
        ? prev.map((p) => (p.id === project.id ? project : p))
        : [...prev, project]
      saveProjects(updated)
      return updated
    })
  }, [])

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => {
      const updated = prev.filter((p) => p.id !== id)
      saveProjects(updated)
      return updated
    })
  }, [])

  const exportJson = useCallback(() => {
    exportProjectsJson(projects)
  }, [projects])

  return { projects, loading, error, saveProject, deleteProject, exportJson }
}
