import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** Fades and lifts its children into place the first time they scroll into view. */
const Reveal = ({ children, delay = 0, y = 12, className, id, as = 'div' }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      id={id}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
