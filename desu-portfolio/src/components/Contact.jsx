import { useState } from 'react'
import { BriefcaseBusiness, Code2, Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'

const contactEmail = 'desalegn@example.com'

export default function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const email = String(data.get('email') || '').trim()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    if (contactEmail === 'desalegn@example.com') {
      setStatus({
        type: 'error',
        message: 'Email delivery is not configured yet. Replace desalegn@example.com with your real email address.',
      })
      return
    }

    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!response.ok) throw new Error('Form submission failed')
      form.reset()
      setStatus({ type: 'success', message: 'Thank you. Your message has been sent.' })
    } catch {
      setStatus({ type: 'error', message: 'Unable to send your message. Please use the email link instead.' })
    } finally {
      setLoading(false)
    }
  }

  const fieldClass = 'mt-2 h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-blue-100'

  return (
    <section id="contact" className="scroll-mt-16 border-t border-gray-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionHeading eyebrow="Contact" title="Let's work together." subtitle="Have a project idea, opportunity, or question? Feel free to contact me. I would be happy to hear from you." />
            <div className="mt-8 space-y-4">
              <a href={`mailto:${contactEmail}`} className="flex items-center gap-3 text-sm font-bold text-slate-700 transition hover:text-accent">
                <span className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 bg-white"><Mail size={16} /></span>
                {contactEmail}
              </a>
              <a href="https://github.com/desuget726-cloud" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-bold text-slate-700 transition hover:text-accent">
                <span className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 bg-white"><Code2 size={16} /></span>
                GitHub
              </a>
              <a href="#" onClick={(event) => event.preventDefault()} className="flex items-center gap-3 text-sm font-bold text-slate-700 transition hover:text-accent">
                <span className="grid h-9 w-9 place-items-center rounded-md border border-gray-200 bg-white"><BriefcaseBusiness size={16} /></span>
                LinkedIn (add profile URL)
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border border-gray-200 bg-white p-5 sm:p-7" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-ink">
                Full Name
                <input className={fieldClass} name="name" type="text" required autoComplete="name" placeholder="Your name" />
              </label>
              <label className="text-sm font-bold text-ink">
                Email Address
                <input className={fieldClass} name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="mt-5 block text-sm font-bold text-ink">
              Subject
              <input className={fieldClass} name="subject" type="text" required placeholder="Project or opportunity" />
            </label>
            <label className="mt-5 block text-sm font-bold text-ink">
              Message
              <textarea className="mt-2 min-h-36 w-full resize-y rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-blue-100" name="message" required placeholder="Tell me about your idea" />
            </label>

            {status.message && (
              <p role="status" className={`mt-4 text-sm font-semibold ${status.type === 'success' ? 'text-emerald-700' : 'text-red-600'}`}>
                {status.message}
              </p>
            )}

            <button type="submit" disabled={loading} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-6">
              {loading ? 'Sending...' : 'Send Message'} <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
