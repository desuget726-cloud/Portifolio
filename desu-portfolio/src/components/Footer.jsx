import { ArrowUp, BriefcaseBusiness, Code2 } from 'lucide-react'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['GitHub', 'github'],
  ['Contact', 'contact'],
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-bold text-ink">Desalegn Getahun</p>
            <p className="mt-1 text-sm text-slate-500">Web Developer</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer navigation">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm font-semibold text-slate-600 transition hover:text-accent">{label}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            <a href="https://github.com/desuget726-cloud" target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 text-slate-600 transition hover:border-accent hover:text-accent" aria-label="GitHub">
              <Code2 size={16} />
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 text-slate-600 transition hover:border-accent hover:text-accent" aria-label="LinkedIn placeholder">
              <BriefcaseBusiness size={16} />
            </a>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} Desalegn Getahun. All rights reserved.</p>
          <button type="button" onClick={scrollTop} className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 text-slate-600 transition hover:border-accent hover:text-accent" aria-label="Back to top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
