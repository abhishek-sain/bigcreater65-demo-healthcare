import { Stethoscope, Baby, HeartPulse, Scan, Activity, FlaskConical } from 'lucide-react'
import { services } from '../data/clinic'

const iconByIndex = [Stethoscope, Baby, HeartPulse, Scan, Activity, FlaskConical]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-center text-3xl font-bold">Our Services</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconByIndex[i % iconByIndex.length]
          return (
            <div key={s.id} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `hsl(${s.hue} 55% 92%)` }}>
                <Icon className="h-5 w-5" style={{ color: `hsl(${s.hue} 45% 32%)` }} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{s.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
