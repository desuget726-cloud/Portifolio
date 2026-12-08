import { ArrowRight, BriefcaseBusiness, Code2, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-16 overflow-hidden bg-white pt-16">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.12fr_.88fr] lg:px-10 lg:py-20">
        <div className="animate-enter">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">Hello, I'm a Frontend Developer</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-accent">Desalegn Getahun.</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl font-semibold leading-8 text-slate-800 sm:text-2xl">
            I build modern, responsive, and user-friendly web experiences.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-slate-600">
            I transform ideas into clean and functional web interfaces. I enjoy developing modern websites using React, JavaScript, and Tailwind CSS.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">
              View My Projects <ArrowRight size={17} />
            </a>
            <a href="#contact" className="inline-flex h-12 items-center rounded-md border border-gray-300 px-5 text-sm font-bold text-ink transition hover:border-accent hover:text-accent">
              Contact Me
            </a>
            <a href="/Desalegn-Getahun-CV.pdf" download className="inline-flex h-12 items-center gap-2 rounded-md border border-gray-300 px-5 text-sm font-bold text-ink transition hover:border-accent hover:text-accent">
              <Download size={16} /> Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a href="https://github.com/desuget726-cloud" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-md border border-gray-200 text-slate-700 transition hover:border-accent hover:text-accent" aria-label="GitHub profile">
              <Code2 size={18} />
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="grid h-10 w-10 place-items-center rounded-md border border-gray-200 text-slate-700 transition hover:border-accent hover:text-accent" aria-label="LinkedIn profile placeholder">
              <BriefcaseBusiness size={18} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-enter-delayed">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-gray-200 bg-slate-50">
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <div className="mb-5 grid h-28 w-28 place-items-center rounded-full border border-gray-200 bg-white text-4xl font-bold text-accent">DG</div>
              <p className="text-sm font-bold text-ink">Profile image placeholder</p>
              <p className="mt-2 max-w-xs text-sm text-slate-500">Replace this area with a professional photo of Desalegn Getahun.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden border-l-4 border-accent bg-white px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,.08)] sm:block">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Based in</p>
            <p className="mt-1 text-sm font-bold text-ink">Ethiopia</p>
          </div>
        </div>
      </div>
    </section>
  )
}
