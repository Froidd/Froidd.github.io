import React from 'react';
import { motion } from 'framer-motion';
import { PALETTE } from '../../styles/palette';
import { useLang } from '../../i18n/context';
import { LANGS } from '../../i18n/translations';
import { FlagES, FlagGB } from './Flags';

const FLAGS = { es: FlagES, en: FlagGB };

const LangToggle = () => {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      style={{
        display: 'inline-flex', padding: '3px', gap: '2px',
        border: `1px solid ${PALETTE.borderStrong}`, borderRadius: '999px',
      }}
    >
      {LANGS.map((code) => {
        const Flag = FLAGS[code];
        const active = code === lang;
        return (
          <button
            key={code}
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={active ? '' : 'nav-link'}
            style={{
              position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '4px 9px', borderRadius: '999px',
              fontSize: '11px', fontWeight: 600, letterSpacing: '.04em',
              color: active ? PALETTE.textPrimary : undefined,
            }}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                style={{
                  position: 'absolute', inset: 0, borderRadius: '999px',
                  backgroundColor: PALETTE.surfaceHover, border: `1px solid ${PALETTE.borderStrong}`,
                }}
              />
            )}
            <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Flag />
              {code.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default LangToggle;
