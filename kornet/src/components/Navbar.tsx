import { useState, useEffect, useRef } from 'react'
import './styles/Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const getFocusableElements = () => {
      const menuItems = menuRef.current
        ? Array.from(menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : []
      const toggle = menuButtonRef.current
      return toggle ? [toggle, ...menuItems] : menuItems
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusableElements()
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      const active = document.activeElement as HTMLElement | null
      if (event.shiftKey) {
        if (active === first || !active || !focusable.includes(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !active || !focusable.includes(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1121px)')
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    desktopQuery.addEventListener('change', handleChange)
    return () => desktopQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className={`navbar-logo ${isOpen ? 'hidden-on-mobile' : ''}`} onClick={() => setIsOpen(false)}>
          <div className="logo-icon-wrapper">
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wheat-icon lucide-wheat"><path d="M2 22 16 8" /><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /><path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" /><path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" /><path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" /><path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" /></svg>
          </div>
          <div className="navbar-logo-text-group">
            <span className="navbar-logo-title">Kornets Hälso Spa</span>
            <span className="navbar-logo-subtitle">av Sofia Knuts Johansson</span>
          </div>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Stäng menyn' : 'Öppna menyn'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`navbar-menu-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} aria-hidden="true"></div>

        <ul id="primary-navigation" ref={menuRef} className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <li><a href="#home" className="nav-link" onClick={() => setIsOpen(false)}>Hem</a></li>
          <li><a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>Om Sofia</a></li>
          <li><a href="#treatments" className="nav-link" onClick={() => setIsOpen(false)}>Behandlingar</a></li>
          <li><a href="#asea" className="nav-link" onClick={() => setIsOpen(false)}>Cellulär intelligens</a></li>
          <li><a href="#reviews" className="nav-link" onClick={() => setIsOpen(false)}>Omdömen</a></li>
          <li><a href="#contact" className="nav-link" onClick={() => setIsOpen(false)}>Kontakt</a></li>
          <li className="nav-cta-item"><a href="https://www.bokadirekt.se/places/kornets-halso-spa-5162" target="_blank" rel="noopener noreferrer" className="navbar-btn" onClick={() => setIsOpen(false)}>Boka tid</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
