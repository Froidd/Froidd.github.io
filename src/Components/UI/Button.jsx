import React from 'react';

/**
 * Minimal button — renders as <a> when `href` is given, otherwise <button>.
 * variant: 'primary' (solid) | 'secondary' (outlined)
 */
const Button = ({ children, href, onClick, variant = 'primary', icon: Icon, target = '_blank', style }) => {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {Icon && <Icon size={15} strokeWidth={1.75} />}
      {children}
    </>
  );

  if (href) {
    const external = target === '_blank';
    return (
      <a href={href} target={target} rel={external ? 'noopener noreferrer' : undefined} className={className} style={style}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className} style={style}>
      {content}
    </button>
  );
};

export default Button;
