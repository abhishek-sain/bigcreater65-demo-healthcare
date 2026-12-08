import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function PatientInquiry() {
  const [form, setForm] = useState({ name: '', email: '', question: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.question.trim()) next.question = 'Please enter your question.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold">Demo Inquiry Sent</h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">This was recorded for this demo only. Please don’t share real medical details here.</p>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
      <h3 className="text-base font-semibold">General Patient Inquiry</h3>
      <p className="text-xs text-[var(--color-muted)]">For general questions only. This demo form does not collect or store real medical information.</p>
      <div>
        <label htmlFor="pi-name" className="mb-1 block text-xs font-medium">Name</label>
        <input id="pi-name" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        {errors.name && <p className="mt-1 text-xs text-red-600" role="alert">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="pi-email" className="mb-1 block text-xs font-medium">Email</label>
        <input id="pi-email" type="email" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        {errors.email && <p className="mt-1 text-xs text-red-600" role="alert">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="pi-question" className="mb-1 block text-xs font-medium">Your Question</label>
        <textarea id="pi-question" rows={3} className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.question} onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))} />
        {errors.question && <p className="mt-1 text-xs text-red-600" role="alert">{errors.question}</p>}
      </div>
      <button type="submit" className="w-full rounded-full bg-[var(--color-accent)] py-2.5 text-sm font-semibold text-white">
        Send Demo Inquiry
      </button>
    </form>
  )
}
