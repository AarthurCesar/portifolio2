import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Star, GitFork, ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/ui/icons'
import { useGithubRepos } from '@/hooks/useGithubRepos'

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  default: '#8b949e',
}

export function GithubSection() {
  const { repos, loading, error } = useGithubRepos('aarthurcesar')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="github" className="py-24 bg-slate-900/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase">Open Source</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 flex items-center justify-center gap-3">
            <GithubIcon size={32} />
            Repositórios
          </h2>
          <p className="text-slate-400 mt-3">Meus projetos públicos no GitHub</p>
        </motion.div>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-slate-800/50 rounded-xl animate-pulse h-36" />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center text-slate-500 py-10">{error}</div>
        )}

        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.05 * i }}
                whileHover={{ y: -4 }}
                className="bg-[#161b22] border border-slate-800 hover:border-slate-600 rounded-xl p-5 flex flex-col gap-3 transition-colors group"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors line-clamp-1">
                    {repo.name}
                  </h3>
                  <ExternalLink size={13} className="text-slate-600 group-hover:text-slate-400 flex-shrink-0 transition-colors" />
                </div>

                {repo.description && (
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
                    {repo.description}
                  </p>
                )}

                <div className="flex items-center gap-4 text-xs text-slate-500">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: LANG_COLORS[repo.language] ?? LANG_COLORS.default }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {repo.stargazers_count > 0 && (
                    <span className="flex items-center gap-1">
                      <Star size={11} />
                      {repo.stargazers_count}
                    </span>
                  )}
                  {repo.forks_count > 0 && (
                    <span className="flex items-center gap-1">
                      <GitFork size={11} />
                      {repo.forks_count}
                    </span>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="https://github.com/aarthurcesar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <GithubIcon size={16} />
            Ver todos os repositórios
          </a>
        </motion.div>
      </div>
    </section>
  )
}
