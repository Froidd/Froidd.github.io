import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PALETTE, FONTS, LAYOUT } from '../../styles/palette';
import { EASE } from '../../styles/animations';

const NAV_LINKS = [
  { label: 'Sobre mí',  target: 'about'     },
  { label: 'Proyectos', target: 'proyectos' },
  { label: 'Contacto',  target: 'contacto'  },
];

const scrollTo = (target) =>
  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });

const Navbar = ({ scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);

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
          backgroundColor: scrolled || menuOpen ? `${PALETTE.bg}d9` : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'blur(12px)' : 'none',
          borderBottom: `1px solid ${scrolled || menuOpen ? PALETTE.border : 'transparent'}`,
          transition: 'background-color .25s ease, border-color .25s ease',
        }}
      >
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '-.01em', color: PALETTE.textPrimary }}
            aria-label="Ir al inicio"
          >
            Froid
          </button>

          <nav className="nav-links" style={{ gap: '32px' }} aria-label="Principal">
            {NAV_LINKS.map(({ label, target }) => (
              <button key={target} className="nav-link" onClick={() => go(target)} style={{ fontSize: '14px', fontWeight: 500 }}>
                {label}
              </button>
            ))}
          </nav>

          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            style={{ alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', color: PALETTE.textSecondary }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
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
            <nav className="container" style={{ display: 'flex', flexDirection: 'column', padding: '8px 24px 16px' }} aria-label="Principal móvil">
              {NAV_LINKS.map(({ label, target }) => (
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
                  {label}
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
