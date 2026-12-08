import { Calendar } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-24 text-white sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(ellipse at bottom right, rgba(127,212,193,0.25), transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-light)]">Compassionate, Modern Care</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Your health, looked after properly.</h1>
        <p className="mt-5 text-white/70">
          General and specialist care under one roof — book an appointment in minutes, not days.
        </p>
        <a href="#appointment" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-light)] px-7 py-3 text-sm font-semibold text-[var(--color-ink)]">
          <Calendar className="h-4 w-4" aria-hidden="true" /> Book an Appointment
        </a>
      </div>
    </section>
  )
}
