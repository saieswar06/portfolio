import React, { useState, useEffect } from 'react';

const navItems = [
  { id: 'home', label: 'home', index: '00' },
  { id: 'about', label: 'about', index: '01' },
  { id: 'experience', label: 'experience', index: '02' },
  { id: 'skills', label: 'skills', index: '03' },
  { id: 'projects', label: 'projects', index: '04' },
  { id: 'contact', label: 'contact', index: '05' }
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#09090b');
    }
  }, [theme]);

  const cycleTheme = () => {
    const order = ['dark', 'light', 'system'];
    const currentIndex = order.indexOf(theme);
    setTheme(order[(currentIndex + 1) % order.length]);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          <a
            href="#home"
            className="navbar-logo"
            onClick={(e) => scrollToSection(e, 'home')}
            aria-label="Anupoju Sai Eswar Kumar Home"
          >
            <span className="prompt-user">sai_eswar</span>
            <span style={{ color: '#ffffff' }}>.dev</span>
            <span className="cursor-blink" aria-hidden="true"></span>
          </a>

          <nav
            id="primary-navigation"
            className={`navbar-nav ${mobileMenuOpen ? 'open' : ''}`}
            aria-label="Terminal Navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => scrollToSection(e, item.id)}
              >
                <span className="nav-index">{item.index}.</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="navbar-status-indicator">
            <span className="status-indicator-dot" aria-hidden="true"></span>
            <span>online</span>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            className="btn btn-secondary btn-sm theme-toggle-btn"
            onClick={cycleTheme}
            aria-label="Toggle Theme"
            title="Switch theme"
          >
            {theme === 'dark' ? (
              <>
                <span>🌙</span>
                <span style={{ marginLeft: '0.3rem', fontSize: '0.75rem' }}>light</span>
              </>
            ) : theme === 'light' ? (
              <>
                <span>☀️</span>
                <span style={{ marginLeft: '0.3rem', fontSize: '0.75rem' }}>dark</span>
              </>
            ) : (
              <>
                <span>🔄</span>
                <span style={{ marginLeft: '0.3rem', fontSize: '0.75rem' }}>system</span>
              </>
            )}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}
            aria-label="Resume PDF"
          >
            cv ↗
          </a>

          {/* Mobile Toggle Button with Explicit Hamburger and X Icons */}
          <button
            type="button"
            className={`navbar-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-controls="primary-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop placed outside header container for proper stacking */}
      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Navbar;
