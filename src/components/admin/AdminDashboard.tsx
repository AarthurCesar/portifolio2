import { useState } from 'react'
import { motion } from 'motion/react'
import { LogOut, Plus, Edit, Trash2, Download, LayoutDashboard } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { useProjects } from '@/hooks/useProjects'
import { ProjectForm } from './ProjectForm'
import type { Project } from '@/types'

export function AdminDashboard() {
  const { logout } = useAdminStore()
  const { projects, saveProject, deleteProject, exportJson } = useProjects()
  const [view, setView] = useState<'list' | 'new' | 'edit'>('list')
  const [editProject, setEditProject] = useState<Project | null>(null)

  const handleSave = (project: Project) => {
    saveProject(project)
    setView('list')
    setEditProject(null)
  }

  const handleEdit = (project: Project) => {
    setEditProject(project)
    setView('edit')
  }

  const handleDelete = (id: string) => {
    if (confirm('Remover este projeto?')) deleteProject(id)
  }

  return (
    <div className="min-h-screen bg-[#0d0f14]">
      {/* Top bar */}
      <div className="glass border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <LayoutDashboard size={18} className="text-purple-400" />
            <span className="font-semibold">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={exportJson}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 border border-slate-700 hover:border-slate-500 rounded-lg"
            >
              <Download size={13} />
              Exportar JSON
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 transition-colors"
            >
              <LogOut size={14} />
              Sair
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {view === 'list' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-bold text-white">
                Projetos ({projects.length})
              </h1>
              <button
                onClick={() => { setEditProject(null); setView('new') }}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Plus size={15} />
                Novo Projeto
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                Nenhum projeto. Clique em "Novo Projeto" para começar.
              </div>
            ) : (
              <div className="space-y-3">
                {[...projects].sort((a, b) => a.order - b.order).map((project) => (
                  <div
                    key={project.id}
                    className="bg-[#161b22] border border-slate-800 rounded-xl p-4 flex items-center gap-4"
                  >
                    {project.desktopImage && (
                      <img
                        src={project.desktopImage}
                        alt={project.title}
                        className="w-20 h-12 object-cover rounded-lg flex-shrink-0 hidden sm:block"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white text-sm truncate">{project.title}</h3>
                        {project.featured && (
                          <span className="px-1.5 py-0.5 bg-purple-600/20 text-purple-400 text-xs rounded">
                            Destaque
                          </span>
                        )}
                        <span className="px-1.5 py-0.5 bg-slate-800 text-slate-500 text-xs rounded">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-slate-500 text-xs truncate mt-0.5">{project.description}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-2 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <ProjectForm
              initial={view === 'edit' ? editProject : null}
              onSave={handleSave}
              onCancel={() => setView('list')}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}
