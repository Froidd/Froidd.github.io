import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../i18n/context';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from '../UI/SectionReveal';

const EMAIL = 'fazeares6567@gmail.com';

const ContactSection = () => {
  const { t } = useLang();

  return (
    <section id="contacto" className="container">
      <div className="section">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
          style={{ marginBottom: '40px' }}
        />

        <SectionReveal delay={0.1}>
          <a
            href={`mailto:${EMAIL}`}
            className="contact-email text-link"
            style={{ fontSize: '32px', fontWeight: 500, letterSpacing: '-.025em', lineHeight: 1.2, gap: '8px' }}
          >
            {EMAIL}
            <ArrowUpRight size={24} strokeWidth={1.5} />
          </a>

          <div style={{ display: 'flex', gap: '24px', marginTop: '32px', fontSize: '14px', fontWeight: 500 }}>
            <a href="https://github.com/Froidd" target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
            <a href="https://froidddd.itch.io" target="_blank" rel="noopener noreferrer" className="text-link">
              itch.io <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default ContactSection;
