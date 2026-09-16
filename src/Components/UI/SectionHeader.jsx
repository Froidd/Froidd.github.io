import React from 'react';
import { PALETTE, FONTS } from '../../styles/palette';
import SectionReveal from './SectionReveal';

const SectionHeader = ({ eyebrow, title, subtitle, style }) => (
  <SectionReveal style={{ marginBottom: '56px', ...style }}>
    {eyebrow && (
      <span style={{
        display: 'block', marginBottom: '16px',
        fontFamily: FONTS.mono, fontSize: '12px', fontWeight: 500,
        letterSpacing: '.08em', textTransform: 'uppercase',
        color: PALETTE.textMuted,
      }}>
        {eyebrow}
      </span>
    )}
    <h2 style={{
      fontSize: '30px', fontWeight: 600, lineHeight: 1.2,
      letterSpacing: '-.025em', color: PALETTE.textPrimary,
      maxWidth: '560px',
    }}>
      {title}
    </h2>
    {subtitle && (
      <p style={{
        marginTop: '14px', maxWidth: '480px',
        fontSize: '15px', lineHeight: 1.7, color: PALETTE.textSecondary,
      }}>
        {subtitle}
      </p>
    )}
  </SectionReveal>
);

export default SectionHeader;
