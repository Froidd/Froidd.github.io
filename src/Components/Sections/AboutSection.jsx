import React from 'react';
import { motion } from 'framer-motion';
import { PALETTE, FONTS } from '../../styles/palette';
import { stagger, staggerItem, viewportOnce } from '../../styles/animations';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from '../UI/SectionReveal';

const SKILLS = [
  'Blueprints y scripting visual',
  'C++ e ingeniería inversa',
  'Optimización de rendimiento',
  'Iluminación y renderizado — Lumen, Nanite',
  'Materiales y simulación física',
  'Realidad virtual y multijugador',
];

const AboutSection = () => (
  <section id="about" className="container">
    <div className="section grid-2">
      <div>
        <SectionHeader
          eyebrow="Sobre mí"
          title="Construyendo en Unreal Engine desde 2021."
          style={{ marginBottom: '32px' }}
        />

        <SectionReveal delay={0.1}>
          <p style={{ fontSize: '15px', lineHeight: 1.8, color: PALETTE.textSecondary, marginBottom: '20px' }}>
            Más de cinco años de experiencia desarrollando experiencias interactivas
            y entornos virtuales dentro de Unreal Engine.
          </p>
          <p style={{ fontSize: '15px', lineHeight: 1.8, color: PALETTE.textSecondary }}>
            Me especializo en Blueprints, animación y optimización de rendimiento, con
            experiencia adicional en modding mediante ingeniería inversa: inyección de DLL,
            SDK dumping y acceso a las funciones internas del motor.
          </p>
        </SectionReveal>
      </div>

      <div>
        <SectionReveal delay={0.15}>
          <span style={{
            display: 'block', marginBottom: '8px',
            fontFamily: FONTS.mono, fontSize: '12px', fontWeight: 500,
            letterSpacing: '.08em', textTransform: 'uppercase', color: PALETTE.textMuted,
          }}>
            Habilidades
          </span>
        </SectionReveal>

        <motion.ul
          variants={stagger(0.05, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          style={{ listStyle: 'none' }}
        >
          {SKILLS.map((skill, i) => (
            <motion.li
              key={skill}
              variants={staggerItem}
              style={{
                display: 'flex', alignItems: 'baseline', gap: '20px',
                padding: '16px 0',
                borderBottom: `1px solid ${PALETTE.border}`,
                fontSize: '15px', color: PALETTE.textPrimary,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: '12px', color: PALETTE.textMuted, flexShrink: 0 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);

export default AboutSection;
