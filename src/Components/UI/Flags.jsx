import React from 'react';

// Inline SVG flags — emoji flags don't render on Windows.
const frame = { width: 18, height: 12, borderRadius: 2, overflow: 'hidden', display: 'block', flexShrink: 0 };

export const FlagES = () => (
  <svg viewBox="0 0 3 2" style={frame} aria-hidden="true">
    <rect width="3" height="2" fill="#AA151B" />
    <rect y="0.5" width="3" height="1" fill="#F1BF00" />
  </svg>
);

export const FlagGB = () => (
  <svg viewBox="0 0 60 30" style={frame} aria-hidden="true">
    <clipPath id="flag-gb-clip">
      <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
    </clipPath>
    <rect width="60" height="30" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-gb-clip)" stroke="#C8102E" strokeWidth="4" />
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
  </svg>
);
