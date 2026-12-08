import { Clock, MapPin, Phone } from 'lucide-react'
import { PatientInquiry } from './PatientInquiry'

const hours = [
  ['Mon – Sat', '9:00 AM – 8:00 PM'],
  ['Sunday', '10:00 AM – 2:00 PM'],
]

export function ContactHours() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-bold">Visit Us</h2>
          <div className="space-y-6">
            <div>
              <Clock className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="mt-2 text-sm font-semibold">Opening Hours</h3>
              <ul className="mt-1 space-y-1 text-sm text-[var(--color-muted)]">
                {hours.map(([d, h]) => (
                  <li key={d} className="flex justify-between gap-4"><span>{d}</span><span>{h}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <MapPin className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="mt-2 text-sm font-semibold">Location</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">A placeholder location for this demo &mdash; a real clinic address would appear here on a live site.</p>
            </div>
            <div>
              <Phone className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="mt-2 text-sm font-semibold">Questions About This Demo?</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Reach the team behind it at{' '}
                <a href="https://abhishek-sain.github.io/bigcreater65/contact/" className="text-[var(--color-accent)] hover:underline" target="_blank" rel="noopener noreferrer">
                  BIGCREATER65
                </a>.
              </p>
            </div>
          </div>
        </div>
        <PatientInquiry />
      </div>
    </section>
  )
}
