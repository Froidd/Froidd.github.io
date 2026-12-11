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
          .btn:disabled { opacity: .6; cursor: default; }

          .contact-form { display: grid; gap: 16px; max-width: 640px; margin-top: 64px; }
          .contact-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .contact-form label { display: grid; gap: 8px; font-size: 13px; font-weight: 500; color: ${PALETTE.textSecondary}; }
          .contact-form input, .contact-form textarea {
            font: inherit; font-size: 15px; color: ${PALETTE.textPrimary};
            background: ${PALETTE.surface}; border: 1px solid ${PALETTE.border}; border-radius: 6px;
            padding: 12px 14px; transition: border-color .15s ease;
          }
          .contact-form input:focus, .contact-form textarea:focus { border-color: ${PALETTE.textSecondary}; }
          .contact-form textarea { resize: vertical; min-height: 140px; }
          .contact-hp { position: absolute; left: -9999px; width: 1px; height: 1px; }

          /* Project cards — rotating gradient ring, shine sweep and lifted shadow on hover */
          @property --ring-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
          @keyframes ring-spin { to { --ring-angle: 360deg; } }
          .project-media {
            border: 1px solid ${PALETTE.border};
            transition: border-color .25s ease, box-shadow .45s ease;
          }
          .project:hover .project-media {
            border-color: transparent;
            box-shadow: 0 40px 80px -28px rgba(0,0,0,.95), 0 0 0 1px rgba(255,255,255,.04);
          }
          .project-ring {
            position: absolute; inset: -1px; border-radius: 9px; padding: 1px;
            pointer-events: none; z-index: 2; opacity: 0;
            background: conic-gradient(from var(--ring-angle), transparent 0 45%, rgba(237,237,237,.95) 70%, transparent 100%);
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor; mask-composite: exclude;
            animation: ring-spin 2.2s linear infinite;
            transition: opacity .35s ease;
          }
          .project:hover .project-ring { opacity: 1; }
          .project-shine {
            position: absolute; top: -30%; bottom: -30%; left: 0; width: 45%;
            pointer-events: none; z-index: 1;
            background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,.06) 40%, rgba(255,255,255,.22) 50%, rgba(255,255,255,.06) 60%, transparent 100%);
          }
          @media (prefers-reduced-motion: reduce) { .project-ring { animation: none; } }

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
            .contact-row { grid-template-columns: 1fr; }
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
