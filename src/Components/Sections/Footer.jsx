import React from 'react';
import { PALETTE } from '../../styles/palette';

const Footer = () => (
  <footer className="container">
    <div
      style={{
        borderTop: `1px solid ${PALETTE.border}`,
        paddingTop: '32px', paddingBottom: '40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '12px',
        fontSize: '13px', color: PALETTE.textMuted,
      }}
    >
      <span>© 2026 Froid</span>
      <span>Desarrollador Unreal Engine</span>
    </div>
  </footer>
);

export default Footer;
