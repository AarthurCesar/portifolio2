import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/ui/icons'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  onClick: () => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-[#161b22] border border-slate-800 rounded-2xl overflow-hidden cursor-pointer card-glow group"
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-slate-900" style={{ aspectRatio: '16/9' }}>
        {project.desktopImage ? (
          <img
            src={project.desktopImage}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-600/30 mx-auto mb-2 flex items-center justify-center">
                <span className="text-purple-400 text-lg font-bold">
                  {project.title[0]}
                </span>
              </div>
              <span className="text-slate-600 text-xs">Sem imagem</span>
            </div>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-purple-600 text-white text-xs font-medium rounded-full">
            Destaque
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-0.5 text-slate-600 text-xs">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-purple-400 group-hover:text-purple-300 font-medium transition-colors">
            Ver detalhes →
          </span>
          <div className="ml-auto flex gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <GithubIcon size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
