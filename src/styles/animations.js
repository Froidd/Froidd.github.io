// Shared framer-motion variants. Motion is limited to short fades and
// small vertical offsets so the interface stays quiet.
export const EASE = [0.16, 1, 0.3, 1];

export const viewportOnce = { once: true, margin: '-60px' };

export const fadeUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const staggerItem = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};
