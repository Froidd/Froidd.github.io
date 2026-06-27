import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { PALETTE, FONTS } from '../../styles/palette';
import Tag from '../UI/Tag';
import Button from '../UI/Button';

// ─── Carousel ────────────────────────────────────────────────────────────────
const ImageCarousel = ({ images, title }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [paused, setPaused] = useState(false);

  const advance = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  // Auto-advance every 3 s, pause on hover
  useEffect(() => {
    if (paused) return;
    const id = setInterval(advance, 3000);
    return () => clearInterval(id);
  }, [advance, paused]);

  const goTo = (next) => {
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center:       { x: 0, opacity: 1 },
    exit:  (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <div
      style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={index}
          src={images[index]}
          alt={`${title} – ${index + 1}`}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
          }}
        />
      </AnimatePresence>

      {/* Dot indicators */}
      <div style={{
        position: 'absolute', bottom: '10px', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', gap: '6px', zIndex: 2,
      }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to image ${i + 1}`}
            style={{
              width: i === index ? '18px' : '6px',
              height: '6px',
              borderRadius: '3px',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'width 0.3s ease, background 0.3s ease',
              backgroundColor: i === index
                ? PALETTE.secondary
                : `${PALETTE.textPrimary}55`,
              backdropFilter: 'blur(4px)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

// ─── Single image (original behaviour) ────────────────────────────────────────
const SingleImage = ({ src, title }) => (
  <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
    <motion.img
      src={src}
      alt={title}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  </div>
);

// ─── Placeholder ──────────────────────────────────────────────────────────────
const Placeholder = () => (
  <div style={{
    aspectRatio: '16/9',
    backgroundColor: PALETTE.bg,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <Gamepad2 size={36} color={PALETTE.textMuted} />
  </div>
);

// ─── ProjectCard ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project }) => {
  // Support both `images` (array) and legacy `image` (string)
  const images = project.images?.length > 0
    ? project.images
    : project.image
      ? [project.image]
      : [];

  const renderMedia = () => {
    if (images.length === 0) return <Placeholder />;
    if (images.length === 1) return <SingleImage src={images[0]} title={project.title} />;
    return <ImageCarousel images={images} title={project.title} />;
  };

  return (
    <motion.div
      whileHover={{ y: -6, borderColor: PALETTE.borderAccent }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{
        backgroundColor: PALETTE.surface,
        border: `1px solid ${PALETTE.border}`,
        borderRadius: '13px', overflow: 'hidden',
      }}
    >
      {/* Media area */}
      <div style={{ position: 'relative' }}>
        {renderMedia()}
        <div style={{
          position: 'absolute', top: '10px', right: '10px',
          backgroundColor: `${PALETTE.bg}cc`,
          border: `1px solid ${PALETTE.border}`,
          borderRadius: '5px', padding: '3px 9px',
          fontSize: '11px', color: PALETTE.textSecondary,
          backdropFilter: 'blur(8px)',
          fontFamily: FONTS.mono,
          zIndex: 3,
        }}>
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '8px' }}>
          <span style={{
            fontSize: '11px', color: PALETTE.secondary,
            textTransform: 'uppercase', letterSpacing: '.08em',
            fontWeight: 600, fontFamily: FONTS.sans,
          }}>
            {project.category}
          </span>
        </div>

        <h3 style={{
          fontSize: '17px', fontWeight: 700, color: PALETTE.textPrimary,
          marginBottom: '10px', fontFamily: FONTS.display, lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <p style={{
          fontSize: '13px', color: PALETTE.textSecondary, lineHeight: 1.7,
          marginBottom: '16px', fontFamily: FONTS.sans,
        }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
          {project.tech.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>

        {project.buttons?.length > 0 && (
          <div style={{
            display: 'flex', gap: '9px',
            borderTop: `1px solid ${PALETTE.border}`, paddingTop: '16px',
          }}>
            {project.buttons.map((btn, i) => (
              <Button
                key={i}
                variant={btn.style}
                href={btn.url}
                icon={btn.icon}
                size="sm"
                customBg={btn.customBg}
                customHover={btn.customHover}
                customText={btn.customText}
                style={{ flex: 1 }}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;