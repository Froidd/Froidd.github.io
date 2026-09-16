import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { PALETTE, FONTS, LAYOUT } from './styles/palette';

import Navbar from './Components/UI/Navbar';
import HeroSection from './Components/Sections/HeroSection';
import AboutSection from './Components/Sections/AboutSection';
import ProjectsSection from './Components/Sections/ProjectsSection';
import ContactSection from './Components/Sections/ContactSection';
import Footer from './Components/Sections/Footer';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', backgroundColor: PALETTE.bg, color: PALETTE.textPrimary, fontFamily: FONTS.sans }}>
        <style>{`
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
          body { background-color: ${PALETTE.bg}; color: ${PALETTE.textPrimary}; font-family: ${FONTS.sans}; }
          section[id] { scroll-margin-top: ${LAYOUT.navHeight}; }
          ::selection { background: ${PALETTE.textPrimary}; color: ${PALETTE.bg}; }
          ::-webkit-scrollbar { width: 6px; }
          ::-webkit-scrollbar-track { background: ${PALETTE.bg}; }
          ::-webkit-scrollbar-thumb { background: ${PALETTE.borderStrong}; border-radius: 3px; }
          a { color: inherit; text-decoration: none; }
          button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }
          img { display: block; max-width: 100%; }
          :focus-visible { outline: 1px solid ${PALETTE.textPrimary}; outline-offset: 3px; border-radius: 2px; }

          .container { max-width: ${LAYOUT.maxWidth}; margin: 0 auto; padding-left: 40px; padding-right: 40px; }
          .section { padding-top: 128px; padding-bottom: 128px; border-top: 1px solid ${PALETTE.border}; }
          .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 96px; align-items: start; }
          .facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
          .projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px 48px; }

          .nav-links { display: flex; }
          .nav-hamburger { display: none; }
          .nav-link { color: ${PALETTE.textSecondary}; transition: color .15s ease; }
          .nav-link:hover { color: ${PALETTE.textPrimary}; }

          .text-link {
            display: inline-flex; align-items: center; gap: 4px;
            color: ${PALETTE.textPrimary};
            text-decoration: underline; text-underline-offset: 4px;
            text-decoration-color: ${PALETTE.borderStrong};
            transition: text-decoration-color .15s ease;
          }
          .text-link:hover { text-decoration-color: ${PALETTE.textPrimary}; }
          .text-link svg { color: ${PALETTE.textMuted}; transition: color .15s ease, transform .15s ease; }
          .text-link:hover svg { color: ${PALETTE.textPrimary}; transform: translate(1px, -1px); }

          .btn {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            height: 42px; padding: 0 20px; border-radius: 6px;
            font-size: 14px; font-weight: 500; white-space: nowrap;
            border: 1px solid transparent;
            transition: background-color .15s ease, border-color .15s ease, color .15s ease;
          }
          .btn-primary { background: ${PALETTE.accent}; color: ${PALETTE.accentText}; border-color: ${PALETTE.accent}; }
          .btn-primary:hover { background: #ffffff; border-color: #ffffff; }
          .btn-secondary { background: transparent; color: ${PALETTE.textPrimary}; border-color: ${PALETTE.borderStrong}; }
          .btn-secondary:hover { background: ${PALETTE.surface}; border-color: #454545; }

          .project-media { border: 1px solid ${PALETTE.border}; transition: border-color .2s ease; }
          .project:hover .project-media { border-color: ${PALETTE.borderStrong}; }

          @media (max-width: 900px) {
            .grid-2 { grid-template-columns: 1fr; gap: 56px; }
            .projects-grid { grid-template-columns: 1fr; gap: 56px; }
          }
          @media (max-width: 768px) {
            .container { padding-left: 24px; padding-right: 24px; }
            .section { padding-top: 88px; padding-bottom: 88px; }
            .facts { grid-template-columns: 1fr; gap: 20px; }
            .nav-links { display: none; }
            .nav-hamburger { display: flex; }
            .hero-title { font-size: 56px !important; }
            .contact-email { font-size: 22px !important; }
          }
        `}</style>

        <Navbar scrolled={scrolled} />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
