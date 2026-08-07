import { useState } from 'react'
import LanguageToggle from './LanguageToggle'

export default function Header({ copy, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="page-frame header-inner">
        <a className="brand-mark" href="#top" onClick={closeMenu} aria-label={copy.accessibility.homeLabel}>
          <span>{copy.brand.initials}</span>
          <span className="brand-name">{copy.brand.name}</span>
        </a>

        <nav
          id="mobile-navigation"
          className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label={copy.navigation.label}
        >
          {copy.navigation.items.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageToggle
            language={language}
            label={copy.accessibility.languageToggle}
            onChange={onLanguageChange}
          />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.accessibility.closeMenu : copy.accessibility.openMenu}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
