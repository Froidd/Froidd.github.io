import React, { useRef, useState, useEffect } from 'react';
import {
  motion, AnimatePresence,
  useMotionValue, useSpring, useTransform, useMotionTemplate,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PALETTE, FONTS } from '../../styles/palette';
import { EASE } from '../../styles/animations';
import { useLang } from '../../i18n/context';

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };
const TILT   = { x: 9, y: 12 };   // max degrees
const PARALLAX = 12;              // px the image drifts against the tilt

// Row-based stagger: the two cards in a grid row come in one after the other.
const rowDelay = (i) => (i % 2) * 0.12;

// ─── Viewport variants (propagate from the card root to media and text) ─────
const cardReveal = {
  hidden: {
    opacity: 0, y: 72, scale: 0.9, rotateX: -16, filter: 'blur(14px)',
    transition: { duration: 0.4, ease: [0.4, 0, 1, 1] },
  },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)',
    transition: {
      type: 'spring', stiffness: 80, damping: 15, mass: 0.9, delay: rowDelay(i),
      opacity: { duration: 0.45, delay: rowDelay(i) },
      filter:  { duration: 0.6,  delay: rowDelay(i) },
    },
  }),
};

const mediaReveal = {
  hidden:  { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } },
  visible: (i) => ({ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.9, ease: EASE, delay: 0.1 + rowDelay(i) } }),
};

const textReveal = {
  hidden:  { opacity: 0, y: 24, transition: { duration: 0.3 } },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.3 + rowDelay(i) } }),
};

// ─── Media ────────────────────────────────────────────────────────────────────
const Media = ({ images, slide, title, imageLabel }) => {
  const imgStyle = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  if (images.length === 1) return <img src={images[0]} alt={title} loading="lazy" style={imgStyle} />;
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={slide}
        src={images[slide]}
        alt={`${title} — ${imageLabel} ${slide + 1}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={imgStyle}
      />
    </AnimatePresence>
  );
};

// ─── Rolling title: the text slides up and a copy slides in from below ────────
const RollingTitle = ({ text, hovered }) => {
  const t = { duration: 0.45, ease: EASE };
  const base = { gridArea: '1 / 1', display: 'block' };
  return (
    <h3 style={{
      display: 'grid', overflow: 'hidden',
      fontSize: '19px', fontWeight: 600, letterSpacing: '-.015em', lineHeight: 1.3,
      color: PALETTE.textPrimary, marginBottom: '10px',
    }}>
      <motion.span aria-hidden={hovered} animate={{ y: hovered ? '-105%' : '0%' }} transition={t} style={base}>{text}</motion.span>
      <motion.span aria-hidden={!hovered} animate={{ y: hovered ? '0%' : '105%' }} transition={t} style={base}>{text}</motion.span>
    </h3>
  );
};

// ─── Card ─────────────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index }) => {
  const { t, pick } = useLang();
  const { title, category, year, description, images = [], tech = [], links = [] } = project;

  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [slide, setSlide] = useState(0);

  // Carousel auto-advance (pauses while hovered)
  useEffect(() => {
    if (hovered || images.length < 2) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, [hovered, images.length]);

  // Cursor position: raw px (for the glare) and normalised 0–1 (for tilt/parallax)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(ny, [0, 1], [TILT.x, -TILT.x]), SPRING);
  const rotateY = useSpring(useTransform(nx, [0, 1], [-TILT.y, TILT.y]), SPRING);
  const imgX    = useSpring(useTransform(nx, [0, 1], [PARALLAX, -PARALLAX]), SPRING);
  const imgY    = useSpring(useTransform(ny, [0, 1], [PARALLAX, -PARALLAX]), SPRING);
  const imgScale = useSpring(1, SPRING);
  const lift     = useSpring(0, SPRING);
  const textZ    = useSpring(0, SPRING);
  const glareOpacity = useSpring(0, { stiffness: 160, damping: 22 });
  const glare = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, rgba(255,255,255,.16), transparent 60%)`;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    px.set(x); py.set(y);
    nx.set(x / r.width); ny.set(y / r.height);
  };
  const onEnter = () => { setHovered(true);  imgScale.set(1.08); lift.set(-10); textZ.set(30); glareOpacity.set(1); };
  const onLeave = () => { setHovered(false); nx.set(0.5); ny.set(0.5); imgScale.set(1); lift.set(0); textZ.set(0); glareOpacity.set(0); };

  return (
    // The observed element is never transformed, so the in-view ratio stays
    // stable while the card itself animates. Variant labels propagate down.
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      custom={index}
      style={{ perspective: '1200px' }}
    >
      <motion.div variants={cardReveal} style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>
        <motion.article
          ref={ref}
          className="project"
          onMouseMove={onMove}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          style={{ rotateX, rotateY, y: lift, transformStyle: 'preserve-3d' }}
        >
          {/* Media frame: ring sits 1px outside the clipped media box */}
          <div style={{ position: 'relative' }}>
            <div className="project-ring" aria-hidden="true" />

            <motion.div
              className="project-media"
              variants={mediaReveal}
              style={{
                position: 'relative', aspectRatio: '16/9', overflow: 'hidden',
                borderRadius: '8px', backgroundColor: PALETTE.surface,
              }}
            >
              <motion.div style={{ position: 'absolute', inset: 0, scale: imgScale, x: imgX, y: imgY }}>
                <Media images={images} slide={slide} title={title} imageLabel={t.projects.image} />
              </motion.div>

              <motion.div
                aria-hidden="true"
                style={{ position: 'absolute', inset: 0, background: glare, opacity: glareOpacity, pointerEvents: 'none', mixBlendMode: 'overlay' }}
              />

              <motion.div
                aria-hidden="true"
                className="project-shine"
                initial={false}
                animate={{ x: hovered ? '260%' : '-120%' }}
                transition={hovered ? { duration: 0.9, ease: EASE } : { duration: 0 }}
                style={{ skewX: -18 }}
              />

              {images.length > 1 && (
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', gap: '6px', zIndex: 3 }}>
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      aria-label={`${t.projects.image} ${i + 1}`}
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%', padding: 0,
                        backgroundColor: i === slide ? PALETTE.textPrimary : `${PALETTE.textPrimary}55`,
                        transition: 'background-color .2s ease',
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Text block floats forward off the tilt plane while hovered */}
          <motion.div variants={textReveal} style={{ paddingTop: '20px', z: textZ }}>
            <div style={{
              fontFamily: FONTS.mono, fontSize: '12px', letterSpacing: '.04em',
              color: PALETTE.textMuted, marginBottom: '10px',
            }}>
              {pick(category)} · {year}
            </div>

            <RollingTitle text={title} hovered={hovered} />

            <p style={{ fontSize: '14px', lineHeight: 1.7, color: PALETTE.textSecondary, marginBottom: '16px' }}>
              {pick(description)}
            </p>

            {tech.length > 0 && (
              <div style={{ fontFamily: FONTS.mono, fontSize: '12px', color: PALETTE.textMuted, marginBottom: links.length ? '18px' : 0 }}>
                {tech.map(pick).join(' · ')}
              </div>
            )}

            {links.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px', fontWeight: 500 }}>
                {links.map(({ label, url }, i) => (
                  <motion.a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    initial={false}
                    animate={{ x: hovered ? 4 : 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: hovered ? i * 0.05 : 0 }}
                  >
                    {label}
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>
        </motion.article>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
