import { Code2, ExternalLink, Image } from 'lucide-react'
import { projects } from '../data/projects'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-y border-gray-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading eyebrow="Featured Projects" title="Some projects I have worked on." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="group flex flex-col overflow-hidden border border-gray-200 bg-white">
              <div className="aspect-[16/10] overflow-hidden border-b border-gray-100 bg-slate-100">
                <div className="flex h-full items-center justify-center text-slate-400 transition duration-300 group-hover:scale-[1.02] group-hover:bg-slate-50">
                  <div className="text-center">
                    <Image className="mx-auto" size={28} strokeWidth={1.5} />
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider">Project screenshot placeholder</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-ink">{project.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.length > 0 ? (
                    project.technologies.map((technology) => (
                      <span key={technology} className="rounded border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-bold text-accent">{technology}</span>
                    ))
                  ) : (
                    <span className="rounded border border-gray-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500">Technologies: add project details</span>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-bold text-white transition hover:bg-blue-700">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-md border border-gray-300 px-4 text-sm font-bold text-ink transition hover:border-accent hover:text-accent">
                    <Code2 size={15} /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
