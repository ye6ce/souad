import React from 'react';

const ParisIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 50 90 L 40 40 L 60 40 Z" fill="#a0a0a0"/>
    <path d="M 45 40 L 55 40 L 55 20 L 45 20 Z" fill="#a0a0a0"/>
    <path d="M 30 90 L 70 90" stroke="#808080" strokeWidth="6" fill="none"/>
    <path d="M 40 60 L 60 60" stroke="#808080" strokeWidth="6" fill="none"/>
  </svg>
);

export default ParisIcon;
