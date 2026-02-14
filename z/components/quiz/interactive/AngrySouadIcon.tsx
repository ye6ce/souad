import React from 'react';

const AngrySouadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <circle cx="50" cy="50" r="30" fill="#e74c3c"/>
    <circle cx="42" cy="45" r="5" fill="white"/>
    <circle cx="58" cy="45" r="5" fill="white"/>
    <path d="M 40 65 A 10 10 0 0 0 60 65" fill="white"/>
    <path d="M 35 35 L 45 40" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M 65 35 L 55 40" stroke="white" strokeWidth="5" strokeLinecap="round"/>
  </svg>
);

export default AngrySouadIcon;
