import { ArrowUpRight, Code2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function GitHubSection() {
  return (
    <section id="github" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 border-y border-gray-200 py-10 md:grid-cols-[1fr_auto]">
          <div className="flex items-start gap-5">
            <div className="hidden h-14 w-14 shrink-0 place-items-center rounded-md border border-gray-200 text-ink sm:grid"><Code2 size={26} /></div>
            <div>
              <SectionHeading eyebrow="Explore My GitHub" title="See my code and ongoing work." subtitle="Explore my GitHub profile to see my projects, source code, and ongoing development work." />
            </div>
          </div>
          <a href="https://github.com/desuget726-cloud" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-bold text-white transition hover:bg-accent">
            Visit GitHub Profile <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
