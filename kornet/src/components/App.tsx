import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Treatments from './Treatments'
import AseaSection from './AseaSection'
import Reviews from './Reviews'
import FAQ from './FAQ'
import Footer from './Footer'
import FadeInSection from './FadeInSection'
import BackToTop from './BackToTop'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Hoppa till innehåll</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <FadeInSection>
          <About />
        </FadeInSection>
        <FadeInSection>
          <Treatments />
        </FadeInSection>
        <FadeInSection>
          <AseaSection />
        </FadeInSection>
        <FadeInSection>
          <Reviews />
        </FadeInSection>
        <FadeInSection>
          <FAQ />
        </FadeInSection>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
