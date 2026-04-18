import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/ui/icons'
import type { Project } from '@/types'
import { DeviceMockup } from './DeviceMockup'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [project, onClose])

  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 bg-[#161b22] border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  <p className="text-slate-400 mt-1">{project.description}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-slate-500 hover:text-white transition-colors ml-4 flex-shrink-0"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Mockups */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-medium">Desktop</p>
                  <DeviceMockup type="desktop" image={project.desktopImage} alt={`${project.title} desktop`} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-medium self-start">Mobile</p>
                  <DeviceMockup type="mobile" image={project.mobileImage} alt={`${project.title} mobile`} />
                </div>
              </div>

              {/* Description */}
              {project.longDescription && (
                <p className="text-slate-400 leading-relaxed mb-6">{project.longDescription}</p>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-800 text-purple-300 text-xs rounded-full border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <ExternalLink size={15} />
                    Ver ao vivo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <GithubIcon size={15} />
                    Código fonte
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
