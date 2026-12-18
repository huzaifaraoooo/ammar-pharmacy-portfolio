import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';
import ammarAvatar from '../assets/portrait/ammar-normal.jpeg';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopNavItems = navItems.filter(item => item.id !== 'contact');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            onClick={e => handleNavClick(e, 'home')}
            aria-label="Hafiz Ammar Akbar — Return to top"
          >
            <span className="navbar__monogram navbar__monogram--photo">
              <img
                src={ammarAvatar}
                alt={personalInfo.fullName}
                className="brand-avatar-img"
                draggable={false}
              />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{personalInfo.brandTag}</span>
              <span className="navbar__brand-role">Pharm-D Graduate</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {desktopNavItems.map(item => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`navbar__link${isActive ? ' navbar__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={e => handleNavClick(e, item.id)}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="navActivePill"
                          className="navbar__active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href="#contact"
            className="navbar__cta"
            onClick={e => handleNavClick(e, 'contact')}
          >
            Connect
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(prev => !prev)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation-drawer"
              className="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="mobile-menu__list">
                {navItems.map(item => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`mobile-menu__link${isActive ? ' mobile-menu__link--active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={e => handleNavClick(e, item.id)}
                      >
                        <span>{item.label}</span>
                        {isActive ? <span className="section-eyebrow__dot" aria-hidden="true" /> : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mobile-menu__footer">
                <a
                  href={personalInfo.emailHref}
                  className="btn btn--ghost"
                  style={{ flex: '1 1 130px' }}
                  aria-label={`Email Hafiz Ammar Akbar at ${personalInfo.email}`}
                >
                  <Mail size={16} aria-hidden="true" />
                  Email
                </a>
                <a
                  href={personalInfo.phoneHref}
                  className="btn btn--primary"
                  style={{ flex: '1 1 150px' }}
                  aria-label={`Call Hafiz Ammar Akbar at ${personalInfo.phoneDisplay}`}
                >
                  <Phone size={16} aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
