import './styles/Hero.css'
import { preload } from 'react-dom'
import desktopHeroAvif1280 from '../assets/stockholm-hero-1280.avif'
import desktopHeroAvif1920 from '../assets/stockholm-hero-1920.avif'
import desktopHeroAvif2560 from '../assets/stockholm-hero-2560.avif'
import mobileHeroAvif720 from '../assets/stockholm-hero-mobile-720.avif'
import mobileHeroAvif1080 from '../assets/stockholm-hero-mobile-1080.avif'
import desktopHero1280 from '../assets/stockholm-hero-1280.webp'
import desktopHero1920 from '../assets/stockholm-hero-1920.webp'
import desktopHero2560 from '../assets/stockholm-hero-2560.webp'
import desktopHeroFallback from '../assets/stockholm-hero-1920.jpg'
import mobileHero720 from '../assets/stockholm-hero-mobile-720.webp'
import mobileHero1080 from '../assets/stockholm-hero-mobile-1080.webp'
import mobileHeroFallback from '../assets/stockholm-hero-mobile-1080.jpg'

const desktopHeroAvifSrcSet = `${desktopHeroAvif1280} 1280w, ${desktopHeroAvif1920} 1920w, ${desktopHeroAvif2560} 2560w`
const mobileHeroAvifSrcSet = `${mobileHeroAvif720} 720w, ${mobileHeroAvif1080} 1080w`
const desktopHeroSrcSet = `${desktopHero1280} 1280w, ${desktopHero1920} 1920w, ${desktopHero2560} 2560w`
const mobileHeroSrcSet = `${mobileHero720} 720w, ${mobileHero1080} 1080w`

function Hero() {
  // The media queries mirror the <picture> below so each device only fetches its own image.
  preload(mobileHeroAvif1080, {
    as: 'image',
    type: 'image/avif',
    media: '(max-width: 1023px)',
    imageSrcSet: mobileHeroAvifSrcSet,
    imageSizes: '100vw',
    fetchPriority: 'high',
  })
  preload(desktopHeroAvif1920, {
    as: 'image',
    type: 'image/avif',
    media: '(min-width: 1024px)',
    imageSrcSet: desktopHeroAvifSrcSet,
    imageSizes: '100vw',
    fetchPriority: 'high',
  })

  return (
    <section className="hero-section" id="home">
      <picture className="hero-media">
        <source media="(max-width: 1023px)" srcSet={mobileHeroAvifSrcSet} sizes="100vw" type="image/avif" />
        <source media="(max-width: 1023px)" srcSet={mobileHeroSrcSet} sizes="100vw" type="image/webp" />
        <source media="(max-width: 1023px)" srcSet={mobileHeroFallback} sizes="100vw" type="image/jpeg" />
        <source srcSet={desktopHeroAvifSrcSet} sizes="100vw" type="image/avif" />
        <source srcSet={desktopHeroSrcSet} sizes="100vw" type="image/webp" />
        <img
          src={desktopHeroFallback}
          srcSet={desktopHeroSrcSet}
          sizes="100vw"
          alt="Utsikt över Stockholms skyline och syrener från Södermalm"
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-overlay" aria-hidden="true"></div>
      <div className="hero-content">
        <div className="hero-content-inner">
          <div className="hero-location">
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
            <span>Södermalm, Stockholm</span>
          </div>
          <h1>Hälsosam ansikts- och kroppsvård på Södermalm</h1>
          <p className="hero-intro">Hudvård, massage och mindfulness i en lugn och stressfri miljö.</p>
          <div className="hero-ctas">
            <a href="https://www.bokadirekt.se/places/kornets-halso-spa-5162" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Boka tid</a>
            <a href="#treatments" className="btn btn-outline">Se behandlingar</a>
          </div>
          <p className="hero-hours">
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            <span>
              <strong>Öppettider:</strong>{' '}
              <span aria-hidden="true">ons–tor 10–18</span>
              <span className="hero-sr-only">onsdag och torsdag 10 till 18</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
