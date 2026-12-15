import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'
import { getWhatsAppLinkGeneral } from '../data/products'
import './Navbar.css'

const navItems = [
  { num: '01', label: 'BERANDA', to: '/', end: true },
  { num: '02', label: 'KATALOG', to: '/catalog', end: false },
  { num: '03', label: 'TENTANG KAMI', to: '/about', end: false },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* Top Utility Index Bar */}
      <div className="utility-bar">
        <div className="utility-bar-inner">
          <div className="utility-left">
            <span className="utility-status-dot" aria-hidden="true" />
            <span className="utility-op-text">
              OP. 24 JAM <span className="utility-sep">/</span> PENGIRIMAN: JABODETABEK &amp; BANDUNG
            </span>
          </div>
          <div className="utility-right">
            <a
              href="https://www.instagram.com/asmahflorist/"
              target="_blank"
              rel="noopener noreferrer"
              className="utility-link utility-ig-link"
            >
              @ASMAHFLORIST
            </a>
            <span className="utility-sep utility-ig-sep" aria-hidden="true">/</span>
            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-link"
            >
              +62 852-8585-2685
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Hairline Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Left Cell: Brand Wordmark */}
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <img src="/logo.png" alt="Asmah Florist Logo" className="navbar-logo-img" />
            <div className="logo-text">
              <span className="logo-name">Asmah Florist</span>
              <span className="logo-sub">FLOWER SPECIALIST</span>
            </div>
          </Link>

          {/* Center Cell: Desktop Navigation */}
          <ul className="navbar-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-index">{item.num}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Cell: Full-Height WhatsApp CTA */}
          <div className="navbar-cta">
            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-wa-btn"
              id="navbar-whatsapp-btn"
            >
              <Phone size={15} />
              <span>HUBUNGI KAMI</span>
            </a>
          </div>

          {/* Mobile Toggle Cell */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            id="mobile-menu-toggle"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          <ul className="mobile-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="mobile-nav-index">{item.num}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href={getWhatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="mobile-wa-btn"
              >
                <Phone size={15} />
                <span>HUBUNGI VIA WHATSAPP</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}

export default Navbar
