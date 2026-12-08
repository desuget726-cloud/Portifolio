import { CodeXml, Wrench, Boxes } from 'lucide-react'
import { skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'

const icons = [CodeXml, Wrench, Boxes]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading eyebrow="Technical Skills" title="Technologies and tools I work with." />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <article key={group.title} className={`border border-gray-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 ${group.featured ? 'lg:-translate-y-2 lg:border-blue-200' : ''}`}>
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-50 text-accent"><Icon size={20} /></div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-ink">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-gray-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">{skill}</span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
