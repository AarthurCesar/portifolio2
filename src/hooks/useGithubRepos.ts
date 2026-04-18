import { useState, useEffect } from 'react'
import type { GithubRepo } from '@/types'

const CACHE_KEY = 'github_repos_cache'
const CACHE_TTL = 60 * 60 * 1000 // 1 hour

export function useGithubRepos(username: string) {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      try {
        const { data, timestamp } = JSON.parse(cached)
        if (Date.now() - timestamp < CACHE_TTL) {
          setRepos(data)
          setLoading(false)
          return
        }
      } catch {
        // ignore invalid cache
      }
    }

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20&type=public`)
      .then((r) => r.json())
      .then((data: GithubRepo[]) => {
        setRepos(data)
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }))
        setLoading(false)
      })
      .catch(() => {
        setError('Não foi possível carregar os repositórios.')
        setLoading(false)
      })
  }, [username])

  return { repos, loading, error }
}
