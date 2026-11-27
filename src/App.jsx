import { useRef } from 'react'
import Navigation from './components/Navigation.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Capabilities from './sections/Capabilities.jsx'
import Services from './sections/Services.jsx'
import Contact from './sections/Contact.jsx'
import { useCinematicHeroMotion } from './animations/useCinematicHeroMotion.js'

function App() {
  const appRef = useRef(null)
  const scrollProgressRef = useRef(0)

  useCinematicHeroMotion({
    scopeRef: appRef,
    scrollProgressRef,
  })

  return (
    <div id="top" ref={appRef} className="min-h-svh w-full bg-background text-foreground">
      <Navigation />
      <main>
        <Hero scrollProgressRef={scrollProgressRef} />
        <About />
        <Experience />
        <Projects />
        <Capabilities />
        <Services />
      </main>
      <Contact />
    </div>
  )
}

export default App
