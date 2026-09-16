import React from 'react';
import { motion } from 'framer-motion';
import { PALETTE, FONTS } from '../../styles/palette';
import { stagger, staggerItem, viewportOnce } from '../../styles/animations';
import { useLang } from '../../i18n/context';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from '../UI/SectionReveal';

const AboutSection = () => {
  const { t } = useLang();

  return (
    <section id="about" className="container">
      <div className="section grid-2">
        <div>
          <SectionHeader
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            style={{ marginBottom: '32px' }}
          />

          <SectionReveal delay={0.1}>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: PALETTE.textSecondary, marginBottom: '20px' }}>
              {t.about.p1}
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: PALETTE.textSecondary }}>
              {t.about.p2}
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
              {t.about.skillsLabel}
            </span>
          </SectionReveal>

          <motion.ul
            variants={stagger(0.05, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            style={{ listStyle: 'none' }}
          >
            {t.about.skills.map((skill, i) => (
              <motion.li
                key={i}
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
};

export default AboutSection;
