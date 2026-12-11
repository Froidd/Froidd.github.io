import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../i18n/context';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from '../UI/SectionReveal';

const EMAIL = 'froiddev@froiddev.site';

const ContactSection = () => {
  const { t } = useLang();
  const f = t.contact.form;
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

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

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '20px', fontWeight: 500, letterSpacing: '-.015em' }}>{f.title}</h3>
            <div className="contact-row">
              <label>{f.name}<input name="name" required maxLength={100} autoComplete="name" /></label>
              <label>{f.email}<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
            </div>
            <label>{f.subject}<input name="subject" required maxLength={150} /></label>
            <label>{f.message}<textarea name="message" required maxLength={5000} rows={6} /></label>
            {/* Honeypot: hidden from people, bots fill it in. */}
            <input name="website" className="contact-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? f.sending : f.send}
              </button>
              <p role="status" style={{ fontSize: '14px', color: status === 'error' ? '#F85149' : 'inherit' }}>
                {status === 'sent' && f.sent}
                {status === 'error' && `${f.error} ${EMAIL}`}
              </p>
            </div>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
};

export default ContactSection;
