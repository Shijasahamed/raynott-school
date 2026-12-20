import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { school, navLinks, topLinks } from './data.js'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Blue banner at the top of every inner page
export function PageHead({ title, text }) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <div className="crumb"><Link to="/">Home</Link> / {title}</div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  )
}

export function Section({ alt, eyebrow, title, lead, children }) {
  return (
    <section className={'s' + (alt ? ' alt' : '')}>
      <div className="wrap">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h2>{title}</h2>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#14284b" />
      <path d="M13 33V11h10c5 0 8 2.6 8 6.5 0 3.2-2.1 5.4-5.3 6L32 33h-5.2l-5.6-8.7H17.6V33z M17.6 21h5c2.4 0 3.8-1.2 3.8-3s-1.4-3-3.8-3h-5z" fill="#fff" />
      <circle cx="34" cy="11" r="3.5" fill="#e8a820" />
    </svg>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="util">
        <div className="wrap">
          <span><strong>Admissions open</strong> for the new academic year</span>
          <div className="links">
            {topLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
            <Link className="wa" to="/contact">WhatsApp Enquiry</Link>
          </div>
        </div>
      </div>
      <header className="main">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Raynott International School home">
            <Logo />
            <span><b>{school.name}</b><small>{school.sub}</small></span>
          </Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            Menu
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main" onClick={() => setOpen(false)}>
            <ul>
              {navLinks.map(([label, to]) => (
                <li key={label}>
                  <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div><b>RAYNOTT INTERNATIONAL SCHOOL</b><br />{school.tagline}</div>
        <div>&copy; 2026 Raynott International School</div>
      </div>
    </footer>
  )
}
