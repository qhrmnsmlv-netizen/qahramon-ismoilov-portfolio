import { BackToTop } from './components/BackToTop'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { useLanguage } from './context/LanguageContext'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { CreativeDNA } from './sections/CreativeDNA'
import { DigitalRoom } from './sections/DigitalRoom'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'
import { Skills } from './sections/Skills'
import { Vision } from './sections/Vision'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main" className="skip-link">{t.meta.skip}</a>
      <div className="ambient" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Preloader />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DigitalRoom />
        <Vision />
        <Experience />
        <CreativeDNA />
        <Services />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
