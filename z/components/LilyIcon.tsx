import React from 'react';

const LilyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M50,95 C20,75 20,40 50,10 C80,40 80,75 50,95 Z" fill="#ecf0f1"/>
    <path d="M50,90 C30,70 30,45 50,15 C70,45 70,70 50,90 Z" fill="#ffffff"/>
    <path d="M50,20 C40,40 40,70 50,85 C60,70 60,40 50,20 Z" fill="#f1c40f"/>
    <circle cx="50" cy="50" r="5" fill="#f39c12"/>
    <path d="M50 50 Q 40 60 30 70" stroke="#f39c12" stroke-width="2" fill="none" />
    <path d="M50 50 Q 60 60 70 70" stroke="#f39c12" stroke-width="2" fill="none" />
    <path d="M50 50 Q 40 40 30 30" stroke="#f39c12" stroke-width="2" fill="none" />
    <path d="M50 50 Q 60 40 70 30" stroke="#f39c12" stroke-width="2" fill="none" />
  </svg>
);

export default LilyIcon;
