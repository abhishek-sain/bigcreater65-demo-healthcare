import { DemoBanner } from './components/DemoBanner'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Doctors } from './components/Doctors'
import { AppointmentForm } from './components/AppointmentForm'
import { ContactHours } from './components/ContactHours'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <DemoBanner />
      <Header />
      <Hero />
      <Services />
      <Doctors />
      <AppointmentForm />
      <ContactHours />
      <Footer />
    </>
  )
}
