import { useState, type FormEvent } from 'react'
import { CheckCircle2, ShieldAlert } from 'lucide-react'
import { doctors } from '../data/clinic'

type FormState = { name: string; phone: string; doctor: string; date: string; time: string }
const initial: FormState = { name: '', phone: '', doctor: doctors[0].name, date: '', time: '' }

export function AppointmentForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [confirmed, setConfirmed] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[\d\s+()-]{7,}$/.test(form.phone)) next.phone = 'Please enter a valid phone number.'
    if (!form.date) next.date = 'Please choose a date.'
    else if (new Date(form.date) < new Date(new Date().toDateString())) next.date = 'Please choose a future date.'
    if (!form.time) next.time = 'Please choose a time.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <section id="appointment" className="mx-auto max-w-md px-5 py-20 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold">Demo Appointment Confirmed</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          An appointment with {form.doctor} on {form.date} at {form.time} was recorded for this demo only &mdash; no
          real appointment was booked, and no medical information was stored.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial)
            setConfirmed(false)
          }}
          className="mt-6 rounded-full bg-[var(--color-ink)] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Book Another Demo Appointment
        </button>
      </section>
    )
  }

  return (
    <section id="appointment" className="bg-[var(--color-ink)] py-20 text-white">
      <div className="mx-auto max-w-md px-5">
        <h2 className="text-center text-3xl font-bold">Book an Appointment</h2>
        <p className="mt-2 flex items-start gap-2 rounded-lg bg-white/10 p-3 text-xs text-white/80">
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          This is a demo booking form. No real appointment is made, and no medical information is collected or stored.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="a-name" className="mb-1 block text-sm font-medium">Full Name</label>
            <input id="a-name" className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm focus:border-[var(--color-accent-light)] focus:outline-none" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            {errors.name && <p className="mt-1 text-xs text-red-300" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="a-phone" className="mb-1 block text-sm font-medium">Phone Number</label>
            <input id="a-phone" type="tel" className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm focus:border-[var(--color-accent-light)] focus:outline-none" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            {errors.phone && <p className="mt-1 text-xs text-red-300" role="alert">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="a-doctor" className="mb-1 block text-sm font-medium">Doctor</label>
            <select id="a-doctor" className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm" value={form.doctor} onChange={(e) => setForm((f) => ({ ...f, doctor: e.target.value }))}>
              {doctors.map((d) => <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="a-date" className="mb-1 block text-sm font-medium">Date</label>
              <input id="a-date" type="date" className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm focus:border-[var(--color-accent-light)] focus:outline-none" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
              {errors.date && <p className="mt-1 text-xs text-red-300" role="alert">{errors.date}</p>}
            </div>
            <div>
              <label htmlFor="a-time" className="mb-1 block text-sm font-medium">Time</label>
              <input id="a-time" type="time" className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm focus:border-[var(--color-accent-light)] focus:outline-none" value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} />
              {errors.time && <p className="mt-1 text-xs text-red-300" role="alert">{errors.time}</p>}
            </div>
          </div>
          <button type="submit" className="w-full rounded-full bg-[var(--color-accent-light)] py-3 text-sm font-semibold text-[var(--color-ink)]">
            Confirm Demo Appointment
          </button>
        </form>
      </div>
    </section>
  )
}
