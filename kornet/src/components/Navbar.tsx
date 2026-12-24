import { useEffect, useRef, useState, type MouseEvent } from 'react'
import './styles/Navbar.css'

const bookingUrl = 'https://www.bokadirekt.se/places/kornets-halso-spa-5162'

// Split in two so the logo can sit in the middle of the bar on wide screens.
const leftLinks = [
  { id: 'about', label: 'Om Sofia' },
  { id: 'treatments', label: 'Behandlingar' },
  { id: 'reviews', label: 'Omdömen' },
]
const rightLinks = [
  { id: 'asea', label: 'Cellulär intelligens' },
  { id: 'contact', label: 'Kontakt' },
]
const allLinks = [...leftLinks, ...rightLinks]

function useScrolled() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return scrolled
}

/** The linked section that currently crosses the upper part of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target.id)
        else visible.delete(target.id)
      }
      setActive(allLinks.findLast(({ id }) => visible.has(id))?.id ?? null)
    }, { rootMargin: '-35% 0px -64% 0px' })

    for (const { id } of allLinks) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }

    // On tall screens the page ends before the contact section reaches the line above.
    const endObserver = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.9 })
    const pageEnd = document.querySelector('.footer-legal')
    if (pageEnd) endObserver.observe(pageEnd)

    return () => {
      observer.disconnect()
      endObserver.disconnect()
    }
  }, [])

  return atEnd ? 'contact' : active
}

function Logo() {
  return (
    <>
      <svg className="site-logo-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 22 16 8" />
      <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
      <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
      <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
      <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" />
      <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
      <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
      <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
      </svg>
      <span className="site-logo-text">
        <span className="site-logo-title">Kornets Hälso Spa</span>
        <span className="site-logo-subtitle">av Sofia Knuts Johansson</span>
      </span>
    </>
  )
}

function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection()
  const menuRef = useRef<HTMLDialogElement>(null)

  // The menu only exists on narrow screens, so close it if the window grows past the breakpoint.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1100px)')
    const handleChange = () => {
      if (wide.matches) menuRef.current?.close()
    }
    wide.addEventListener('change', handleChange)
    return () => wide.removeEventListener('change', handleChange)
  }, [])

  const closeOnLink = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest('a')) menuRef.current?.close()
  }

  const renderLinks = (links: typeof allLinks) => links.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} className="nav-link" aria-current={active === id ? 'true' : undefined}>
        {label}
      </a>
    </li>
  ))

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="site-nav" aria-label="Huvudmeny">
        <ul className="nav-list" role="list">{renderLinks(leftLinks)}</ul>

        <a href="#home" className="site-logo"><Logo /></a>

        <ul className="nav-list nav-list-end" role="list">
          {renderLinks(rightLinks)}
          <li>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-outline nav-booking">Boka tid</a>
          </li>
        </ul>

        <button type="button" className="menu-toggle" aria-haspopup="dialog" onClick={() => menuRef.current?.showModal()}>
          Meny
          <span className="menu-toggle-icon" aria-hidden="true"></span>
        </button>
      </nav>

      {/* A native modal dialog handles focus, Escape and making the page behind it inert. */}
      <dialog ref={menuRef} className="menu" aria-label="Meny" onClick={closeOnLink}>
        <div className="menu-bar">
          <a href="#home" className="site-logo"><Logo /></a>
          <button type="button" className="menu-toggle" onClick={() => menuRef.current?.close()}>
            Stäng
            <span className="menu-toggle-icon is-close" aria-hidden="true"></span>
          </button>
        </div>

        <nav aria-label="Mobilmeny">
          <ul className="menu-list" role="list">{renderLinks(allLinks)}</ul>
        </nav>

        <div className="menu-footer">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Boka tid</a>
          <p>
            Ons–tor 10–18<br />
            Fatbursgatan 18A, Södermalm<br />
            <a href="tel:+46708912510">070-891 25 10</a>
          </p>
        </div>
      </dialog>
    </header>
  )
}

export default Navbar
