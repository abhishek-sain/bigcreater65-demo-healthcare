import { User } from 'lucide-react'
import { doctors } from '../data/clinic'

export function Doctors() {
  return (
    <section id="doctors" className="bg-[var(--color-card)] py-20">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="mb-8 text-center text-3xl font-bold">Meet Our Doctors</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <div key={d.id} className="rounded-2xl border border-[var(--color-border)] p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `hsl(${d.hue} 50% 92%)` }}>
                <User className="h-7 w-7" style={{ color: `hsl(${d.hue} 40% 32%)` }} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">{d.name}</h3>
              <p className="mt-1 text-xs font-medium text-[var(--color-accent)]">{d.specialty}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">{d.bio}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-[var(--color-muted)]">Fictional doctor profiles created for this concept demo.</p>
      </div>
    </section>
  )
}
