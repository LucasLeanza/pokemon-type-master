import ThemeToggle from "./ThemeToggle"
import './Header.css'

/**
 * Barra superior de la app
 * 
 * recube el buscador como "children": el Header no sabe ni le importa qué buscador es, solo le guarda un lugar en el medio
 */

function Header({ children }) {
  return (
    <header className="header">
      <a href="/" className="header__brand">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path d="M2 14h24" stroke="currentColor" strokeWidth="2"/>
        <circle cx="14" cy="14" r="4" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
      </svg>
      <span>Type Master</span>
      </a>

      <div className="header__search">{children}</div>

      <div className="header__actions">
        <ThemeToggle />
      </div>
    </header>
  )
}

export default Header