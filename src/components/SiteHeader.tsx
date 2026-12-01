import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = ['About', 'Skills', 'Projects', 'Certifications', 'Contact']

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(entry.target.id === 'home' ? '' : entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0 },
    )
    ;['home', ...links.map((label) => label.toLowerCase())].forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    document.querySelector<HTMLAnchorElement>('#main-navigation a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="nav-wrap section-wrap">
        <a href="/" className="brand" aria-label="Ashish Anand — home">
          AJ<span>.</span>
          <span className="brand-divider" />
          <span className="brand-name">ASHISH ANAND</span>
        </a>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`main-nav ${open ? 'is-open' : ''}`}
        >
          {links.map((label) => (
            <a
              key={label}
              href={`/#${label.toLowerCase()}`}
              className={active === label.toLowerCase() ? 'active' : ''}
              aria-current={
                active === label.toLowerCase() ? 'location' : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="/#contact"
            className="mobile-contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <a className="nav-contact" href="/#contact">
          Let’s talk <ArrowUpRight size={15} />
        </a>
        <button
          type="button"
          id="menu-toggle"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
