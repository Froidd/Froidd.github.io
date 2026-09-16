import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from '../UI/SectionReveal';

const EMAIL = 'fazeares6567@gmail.com';

const ContactSection = () => (
  <section id="contacto" className="container">
    <div className="section">
      <SectionHeader
        eyebrow="Contacto"
        title="Trabajemos juntos."
        subtitle="Abierto a colaboraciones y proyectos de desarrollo de videojuegos."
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
          <a href="https://rxfroi.itch.io" target="_blank" rel="noopener noreferrer" className="text-link">
            itch.io <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default ContactSection;
