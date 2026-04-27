import Nav from './components/Nav'
import Hero from './components/Hero'
import Challenge from './components/Challenge'
import Shift from './components/Shift'
import What from './components/What'
import HowItWorks from './components/HowItWorks'
import Why from './components/Why'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink text-bone">
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Challenge />
        <Shift />
        <What />
        <HowItWorks />
        <Why />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
