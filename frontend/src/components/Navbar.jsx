import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Delfine India Technology home" onClick={closeMenu}>
          <Brand />
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
        </button>
        <div className={`nav-content${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          <div
            className="flex flex-col items-stretch gap-0 nav:flex-row nav:items-center nav:gap-[27px]"
            data-nav-links
          >
            {links.map(([label, href]) => (
              <NavLink end={href === '/'} to={href} key={label} onClick={closeMenu}>{label}</NavLink>
            ))}
          </div>
          <Link className="button button-primary nav-cta" to="/contact" onClick={closeMenu}>
            Get in Touch <Icon name="arrowUpRight" size={16} />
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar