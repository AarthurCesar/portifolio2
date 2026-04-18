import { GithubIcon } from '@/components/ui/icons'

export function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Arthur César. Todos os direitos reservados.
        </span>
        <a
          href="https://github.com/aarthurcesar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-sm"
        >
          <GithubIcon size={16} />
          aarthurcesar
        </a>
      </div>
    </footer>
  )
}
