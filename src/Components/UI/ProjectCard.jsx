import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PALETTE, FONTS } from '../../styles/palette';

const MEDIA_STYLE = {
  position: 'relative', aspectRatio: '16/9', overflow: 'hidden',
  borderRadius: '8px', backgroundColor: PALETTE.surface,
};

// ─── Media ────────────────────────────────────────────────────────────────────
const Carousel = ({ images, title }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, [paused, images.length]);

  return (
    <div
      className="project-media"
      style={MEDIA_STYLE}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={images[index]}
          alt={`${title} — ${index + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AnimatePresence>

      <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', gap: '6px', zIndex: 2 }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Imagen ${i + 1}`}
            style={{
              width: '6px', height: '6px', borderRadius: '50%', padding: 0,
              backgroundColor: i === index ? PALETTE.textPrimary : `${PALETTE.textPrimary}55`,
              transition: 'background-color .2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const SingleImage = ({ src, title }) => (
  <div className="project-media" style={MEDIA_STYLE}>
    <img src={src} alt={title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

// ─── Card ─────────────────────────────────────────────────────────────────────
const ProjectCard = ({ project }) => {
  const { title, category, year, description, images = [], tech = [], links = [] } = project;

  return (
    <article className="project">
      {images.length > 1
        ? <Carousel images={images} title={title} />
        : images.length === 1 && <SingleImage src={images[0]} title={title} />}

      <div style={{ paddingTop: '20px' }}>
        <div style={{
          fontFamily: FONTS.mono, fontSize: '12px', letterSpacing: '.04em',
          color: PALETTE.textMuted, marginBottom: '10px',
        }}>
          {category} · {year}
        </div>

        <h3 style={{ fontSize: '19px', fontWeight: 600, letterSpacing: '-.015em', lineHeight: 1.3, color: PALETTE.textPrimary, marginBottom: '10px' }}>
          {title}
        </h3>

        <p style={{ fontSize: '14px', lineHeight: 1.7, color: PALETTE.textSecondary, marginBottom: '16px' }}>
          {description}
        </p>

        {tech.length > 0 && (
          <div style={{ fontFamily: FONTS.mono, fontSize: '12px', color: PALETTE.textMuted, marginBottom: links.length ? '18px' : 0 }}>
            {tech.join(' · ')}
          </div>
        )}

        {links.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px', fontWeight: 500 }}>
            {links.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-link">
                {label}
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
