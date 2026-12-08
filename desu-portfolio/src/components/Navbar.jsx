import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['GitHub', 'github'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )

    links.forEach(([, id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const handleLink = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/90 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Primary navigation">
        <a href="#home" onClick={handleLink} className="text-lg font-bold text-ink" aria-label="Desalegn portfolio home">
          Desalegn<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link text-sm font-semibold ${active === id ? 'text-accent' : 'text-slate-600'}`}
            >
              {label}
            </a>
          ))}
          <a href="/Desalegn-Getahun-CV.pdf" download className="inline-flex h-10 items-center gap-2 rounded-md bg-ink px-4 text-sm font-bold text-white transition hover:bg-accent">
            <Download size={16} /> Download CV
          </a>
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-md border border-gray-200 text-ink lg:hidden" aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gray-200 bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={handleLink} className={`border-b border-gray-100 py-3 text-sm font-semibold ${active === id ? 'text-accent' : 'text-slate-700'}`}>
                {label}
              </a>
            ))}
            <a href="/Desalegn-Getahun-CV.pdf" download className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ink text-sm font-bold text-white">
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
