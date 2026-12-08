import { ArrowRight, Code2, Lightbulb, TrendingUp } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-y border-gray-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading eyebrow="About Me" title="Get to know me." />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="flex h-full items-center justify-center p-8 text-center">
              <div>
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-gray-200 text-3xl font-bold text-accent">DG</div>
                <p className="mt-4 text-sm font-bold text-ink">Professional profile photo</p>
                <p className="mt-1 text-sm text-slate-500">Replace with your own image.</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-700">
              I'm Desalegn Getahun, a passionate Frontend Developer who enjoys building modern and responsive web applications. I focus on creating clean interfaces, improving user experiences, and writing maintainable code.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              I enjoy learning new technologies, exploring modern web development practices, and turning ideas into practical digital solutions.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              My goal is to continue growing as a developer and contribute to meaningful software projects.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                [Code2, 'Frontend Interests'],
                [Lightbulb, 'Problem Solving'],
                [TrendingUp, 'Continuous Learning'],
              ].map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-3 border-l-2 border-accent pl-3 py-1">
                  <Icon size={18} className="text-accent" />
                  <span className="text-sm font-bold text-ink">{label}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="mt-8 inline-flex h-11 items-center gap-2 rounded-md border border-gray-300 px-4 text-sm font-bold text-ink transition hover:border-accent hover:text-accent">
              Contact Me <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
