import React from 'react';
import { motion } from 'framer-motion';
import { PALETTE, FONTS } from '../../styles/palette';
import { stagger, staggerItem } from '../../styles/animations';
import Button from '../UI/Button';

const FACTS = [
  { value: '5+',      label: 'Años con Unreal Engine' },
  { value: '1.000+',  label: 'Horas de desarrollo'    },
  { value: 'UE 5.4+', label: 'Blueprints · C++'       },
];

const HeroSection = () => {
  const scrollToProjects = () =>
    document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="container"
      style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        paddingTop: '128px', paddingBottom: '48px',
      }}
    >
      <motion.div
        variants={stagger(0.08, 0.1)}
        initial="hidden"
        animate="visible"
        style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '640px' }}
      >
        {/* Availability */}
        <motion.div
          variants={staggerItem}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '32px',
            fontFamily: FONTS.mono, fontSize: '12px', letterSpacing: '.04em', color: PALETTE.textSecondary,
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: PALETTE.success, display: 'inline-block' }} />
          Disponible para proyectos · 2026
        </motion.div>

        <motion.h1
          className="hero-title"
          variants={staggerItem}
          style={{
            fontSize: '80px', fontWeight: 600, lineHeight: 1,
            letterSpacing: '-.04em', color: PALETTE.textPrimary,
            marginBottom: '20px',
          }}
        >
          Froid
        </motion.h1>

        <motion.p
          variants={staggerItem}
          style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-.015em', color: PALETTE.textPrimary, marginBottom: '20px' }}
        >
          Desarrollador Unreal Engine
        </motion.p>

        <motion.p
          variants={staggerItem}
          style={{ fontSize: '16px', lineHeight: 1.7, color: PALETTE.textSecondary, maxWidth: '520px', marginBottom: '40px' }}
        >
          Especializado en Blueprints, optimización de rendimiento y modding mediante
          ingeniería inversa. Más de cinco años construyendo experiencias interactivas en Unreal Engine.
        </motion.p>

        <motion.div variants={staggerItem} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button variant="primary" onClick={scrollToProjects}>Ver proyectos</Button>
          <Button variant="secondary" href="mailto:fazeares6567@gmail.com" target="_self">Contactar</Button>
        </motion.div>
      </motion.div>

      {/* Facts strip */}
      <motion.div
        className="facts"
        variants={stagger(0.06, 0.6)}
        initial="hidden"
        animate="visible"
        style={{ marginTop: '96px', paddingTop: '32px', borderTop: `1px solid ${PALETTE.border}` }}
      >
        {FACTS.map(({ value, label }) => (
          <motion.div key={label} variants={staggerItem}>
            <div style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-.02em', color: PALETTE.textPrimary, lineHeight: 1.2 }}>
              {value}
            </div>
            <div style={{ marginTop: '6px', fontSize: '13px', color: PALETTE.textMuted }}>
              {label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroSection;
