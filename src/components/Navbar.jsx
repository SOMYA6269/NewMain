import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logoImg from '../assets/images/ddfinal.png'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const { user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 20)
      if (currentY > lastScrollY && currentY > 80) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      setLastScrollY(currentY)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastScrollY])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
    return () => document.body.classList.remove('no-scroll')
  }, [mobileMenuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <nav className={`navbar ${hidden ? 'navbar-hidden' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="logo-container">
            <img src={logoImg} alt="Drag & Drop Logo" className="navbar-logo-img" />
            <div className="brand-text">
              <h1>Drag & Drop</h1>
              <p>Software Tools</p>
            </div>
          </div>
        </Link>
        
        <button 
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
        
        {mobileMenuOpen && (
          <div className={`nav-overlay ${mobileMenuOpen ? 'active' : ''}`}>
            <div id="mobile-menu" className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
              <button 
                className="mobile-menu-close"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="nav-links-content">
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
                <Link to="/features" className={`nav-link ${location.pathname === '/features' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                  Features
                </Link>
                <Link to="/pricing" className={`nav-link ${location.pathname === '/pricing' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                  Pricing
                </Link>
                <Link to="/upcoming-tools" className={`nav-link ${location.pathname === '/upcoming-tools' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                  Upcoming Tools
                </Link>
                <Link to="/support/contact" className={`nav-link ${location.pathname.startsWith('/support') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </Link>
                {user ? (
                  <Link to="/account/profile" className="nav-link nav-account" onClick={() => setMobileMenuOpen(false)}>
                    <span className="account-avatar">{user.name?.charAt(0).toUpperCase() || 'U'}</span>
                    <span>My Account</span>
                  </Link>
                ) : (
                  <Link to="/account" className="nav-link nav-cta" onClick={() => setMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div className="nav-links desktop-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/features" className={`nav-link ${location.pathname === '/features' ? 'active' : ''}`}>
            Features
          </Link>
          <Link to="/pricing" className={`nav-link ${location.pathname === '/pricing' ? 'active' : ''}`}>
            Pricing
          </Link>
          <Link to="/upcoming-tools" className={`nav-link ${location.pathname === '/upcoming-tools' ? 'active' : ''}`}>
            Upcoming Tools
          </Link>
          <Link to="/support/contact" className={`nav-link ${location.pathname.startsWith('/support') ? 'active' : ''}`}>
            Contact
          </Link>
          {user ? (
            <Link to="/account/profile" className="nav-link nav-account">
              <span className="account-avatar">{user.name?.charAt(0).toUpperCase() || 'U'}</span>
            </Link>
          ) : (
            <Link to="/account" className="nav-link nav-cta">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
