import { useRef, type ChangeEvent } from 'react'
import { Upload, X } from 'lucide-react'

interface ImageUploadFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export function ImageUploadField({ label, value, onChange }: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onChange(ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <div className="relative">
        {value ? (
          <div className="relative rounded-lg overflow-hidden border border-slate-700 group">
            <img src={value} alt={label} className="w-full h-40 object-cover object-top" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="px-3 py-1.5 bg-slate-800 text-slate-200 text-xs rounded-lg hover:bg-slate-700 transition-colors"
              >
                Alterar
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                className="p-1.5 bg-red-800 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full h-32 border-2 border-dashed border-slate-700 hover:border-purple-600 rounded-lg flex flex-col items-center justify-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <Upload size={20} />
            <span className="text-sm">Clique para fazer upload</span>
            <span className="text-xs">PNG, JPG, WebP</span>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
      </div>
      <p className="text-xs text-slate-600 mt-1">
        Ou insira um caminho: /images/projects/arquivo.png
      </p>
      <input
        type="text"
        value={value.startsWith('data:') ? '' : value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/projects/..."
        className="w-full mt-1 bg-slate-900 border border-slate-700 focus:border-purple-500 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 outline-none transition-colors"
      />
    </div>
  )
}
