import React from 'react';
import { PALETTE } from '../../styles/palette';
import { useLang } from '../../i18n/context';

const Footer = () => {
  const { t } = useLang();

  return (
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
        <span>{t.footer.role}</span>
      </div>
    </footer>
  );
};

export default Footer;
