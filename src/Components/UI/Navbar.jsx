import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PALETTE, FONTS, LAYOUT } from '../../styles/palette';
import { EASE } from '../../styles/animations';
import { useLang } from '../../i18n/context';
import LangToggle from './LangToggle';

const NAV_TARGETS = [
  { key: 'about',    target: 'about'     },
  { key: 'projects', target: 'proyectos' },
  { key: 'contact',  target: 'contacto'  },
];

const scrollTo = (target) =>
  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });

const Navbar = ({ scrolled }) => {
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = scrolled || menuOpen;

  const go = (target) => {
    scrollTo(target);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: LAYOUT.navHeight,
          backgroundColor: solid ? `${PALETTE.bg}d9` : 'transparent',
          backdropFilter: solid ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: solid ? 'blur(12px)' : 'none',
          borderBottom: `1px solid ${solid ? PALETTE.border : 'transparent'}`,
          transition: 'background-color .25s ease, border-color .25s ease',
        }}
      >
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '-.01em', color: PALETTE.textPrimary }}
            aria-label={t.nav.home}
          >
            Froid
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <nav className="nav-links" style={{ gap: '32px' }}>
              {NAV_TARGETS.map(({ key, target }) => (
                <button key={target} className="nav-link" onClick={() => go(target)} style={{ fontSize: '14px', fontWeight: 500 }}>
                  {t.nav[key]}
                </button>
              ))}
            </nav>

            <LangToggle />

            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              style={{ alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', marginRight: '-8px', color: PALETTE.textSecondary }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
            style={{
              position: 'fixed', top: LAYOUT.navHeight, left: 0, right: 0, zIndex: 99,
              backgroundColor: PALETTE.bg,
              borderBottom: `1px solid ${PALETTE.border}`,
            }}
          >
            <nav className="container" style={{ display: 'flex', flexDirection: 'column', padding: '8px 24px 16px' }}>
              {NAV_TARGETS.map(({ key, target }) => (
                <button
                  key={target}
                  className="nav-link"
                  onClick={() => go(target)}
                  style={{
                    textAlign: 'left', padding: '14px 0',
                    fontSize: '15px', fontWeight: 500, fontFamily: FONTS.sans,
                    borderBottom: `1px solid ${PALETTE.border}`,
                  }}
                >
                  {t.nav[key]}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
