import Nav     from './components/Nav'
import Hero    from './components/Hero'
import TechRibbon from './components/TechRibbon'
import About   from './components/About'
import Services from './components/Services'
import Work    from './components/Work'
import CaseStudy from './components/CaseStudy'
import Certificate from './components/Certificate'
import Contact from './components/Contact'
import Footer  from './components/Footer'
import LagosLife from './components/LagosLife'

export default function App() {
  if (window.location.pathname === '/game' || window.location.pathname === '/game/') {
    return <LagosLife />
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TechRibbon />
        <div className="divider" />
        <About />
        <Services />
        <Work />
        <CaseStudy />
        <Certificate />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
