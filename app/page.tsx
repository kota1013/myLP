import Hero from './components/Hero'
import Problems from './components/Problems'
import Strengths from './components/Strengths'
import Services from './components/Services'
import Flow from './components/Flow'
import Profile from './components/Profile'
import Achievements from './components/Achievements'
import FAQ from './components/FAQ'
import CTA from './components/CTA'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Problems />
      <Strengths />
      <Services />
      <Flow />
      <Achievements />
      <Profile />
      <FAQ />
      <CTA />
    </main>
  )
}
