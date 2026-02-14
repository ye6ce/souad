import React from 'react';

const LaughIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <circle cx="50" cy="50" r="30" fill="#f1c40f"/>
    <path d="M 35 55 Q 50 70 65 55" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M 40 40 L 45 45" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M 60 40 L 55 45" stroke="white" strokeWidth="5" strokeLinecap="round"/>
  </svg>
);

export default LaughIcon;
