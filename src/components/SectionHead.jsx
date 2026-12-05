import React from 'react';
import Reveal from './Reveal';

const SectionHead = ({ title, text }) => (
  <Reveal className="section-head">
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </Reveal>
);

export default SectionHead;
