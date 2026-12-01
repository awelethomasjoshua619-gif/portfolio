import { useState, useEffect, useRef } from 'react'
import styles from './Nav.module.css'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Certificates', href: '#certificate' },
  { label: 'Contact', href: '#contact' },
  { label: 'Start a project', href: '#project-planner' },
]

export default function Nav() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    let frame = 0
    const updateNav = () => {
      const isDesktop = window.innerWidth >= 768
      const progress = Math.min(window.scrollY / 1000, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 4)
      const wideWidth = Math.min(window.innerWidth * 0.88, 980)
      const compactWidth = window.innerWidth <= 1200 ? 760 : 640
      const target = navRef.current

      setScrolled(window.scrollY > 36)
      if (target && isDesktop) {
        target.style.width = `${wideWidth - (wideWidth - compactWidth) * easedProgress}px`
      } else if (target) {
        target.style.removeProperty('width')
      }
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateNav)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateNav()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id], section[id]')]
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible) setActiveSection(`#${visible.target.id}`)
    }, { threshold: 0.35 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
  }, [isMenuOpen])

  const toggleMenu = () => setMenuOpen((prev) => !prev)

  return (
    <nav
      ref={navRef}
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''} ${
        isMenuOpen ? styles.open : ''
      }`}
    >
      <a href="#" className={styles.logo} onClick={() => setMenuOpen(false)}>
        Awele T.J.I.
      </a>

      <button
        className={styles.menuButton}
        onClick={toggleMenu}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
      >
        <span className={styles.menuIcon} />
      </button>

      <div className={styles.menu}>
        <ul className={styles.links}>
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a className={`${href === '#project-planner' ? styles.primaryLink : ''} ${activeSection === href ? styles.activeLink : ''}`} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
