import React from 'react';
import { motion } from 'framer-motion';
import { EASE, viewportOnce } from '../../styles/animations';

/** Scroll-triggered fade-up. Kept deliberately subtle. */
const SectionReveal = ({ children, delay = 0, style, className }) => (
  <motion.div
    className={className}
    style={style}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.6, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

export default SectionReveal;
