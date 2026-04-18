import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { X, Plus } from 'lucide-react'
import type { Project } from '@/types'
import { ImageUploadField } from './ImageUploadField'

interface ProjectFormProps {
  initial?: Project | null
  onSave: (project: Project) => void
  onCancel: () => void
}

const EMPTY: Project = {
  id: '',
  title: '',
  description: '',
  longDescription: '',
  tags: [],
  category: 'web',
  desktopImage: '',
  mobileImage: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0,
  createdAt: new Date().toISOString().split('T')[0],
}

export function ProjectForm({ initial, onSave, onCancel }: ProjectFormProps) {
  const [form, setForm] = useState<Project>(initial ?? EMPTY)
  const [tagInput, setTagInput] = useState('')

  const set = (field: keyof Project, value: unknown) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const addTag = () => {
    const t = tagInput.trim()
    if (t && !form.tags.includes(t)) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, t] }))
    }
    setTagInput('')
  }

  const handleTagKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); addTag() }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const id = form.id || form.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    onSave({ ...form, id })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <h2 className="text-lg font-bold text-white mb-6">
        {initial ? 'Editar Projeto' : 'Novo Projeto'}
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Título *">
          <input
            required
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            className="input-base"
            placeholder="Nome do projeto"
          />
        </Field>
        <Field label="Categoria">
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            className="input-base"
          >
            <option value="web">Web</option>
            <option value="extension">Extensão</option>
            <option value="tool">Ferramenta</option>
            <option value="other">Outro</option>
          </select>
        </Field>
      </div>

      <Field label="Descrição curta *">
        <input
          required
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          className="input-base"
          placeholder="Uma linha sobre o projeto"
        />
      </Field>

      <Field label="Descrição longa">
        <textarea
          value={form.longDescription}
          onChange={(e) => set('longDescription', e.target.value)}
          className="input-base min-h-24 resize-y"
          placeholder="Detalhes sobre o projeto..."
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="URL ao vivo">
          <input
            value={form.liveUrl}
            onChange={(e) => set('liveUrl', e.target.value)}
            className="input-base"
            placeholder="https://"
          />
        </Field>
        <Field label="URL GitHub">
          <input
            value={form.githubUrl}
            onChange={(e) => set('githubUrl', e.target.value)}
            className="input-base"
            placeholder="https://github.com/..."
          />
        </Field>
      </div>

      <Field label="Tags">
        <div className="flex flex-wrap gap-2 mb-2">
          {form.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700"
            >
              {tag}
              <button
                type="button"
                onClick={() => set('tags', form.tags.filter((t) => t !== tag))}
                className="text-slate-500 hover:text-red-400 transition-colors"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKey}
            className="input-base flex-1"
            placeholder="Digite e pressione Enter"
          />
          <button
            type="button"
            onClick={addTag}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Ordem">
          <input
            type="number"
            value={form.order}
            onChange={(e) => set('order', Number(e.target.value))}
            className="input-base"
          />
        </Field>
        <Field label="Opções">
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
              className="accent-purple-500"
            />
            <span className="text-sm text-slate-300">Destacar projeto</span>
          </label>
        </Field>
      </div>

      <ImageUploadField
        label="Imagem Desktop"
        value={form.desktopImage}
        onChange={(v) => set('desktopImage', v)}
      />

      <ImageUploadField
        label="Imagem Mobile"
        value={form.mobileImage}
        onChange={(v) => set('mobileImage', v)}
      />

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors"
        >
          Salvar
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      {children}
    </div>
  )
}
