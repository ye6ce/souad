import React from 'react';

const YanisKoulchiIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <circle cx="50" cy="50" r="30" fill="#f1c40f"/>
    <path d="M50,50 C40,40 60,40 50,50" fill="#e74c3c"/>
    <path d="M 40 30 L 60 30" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M 50 30 L 50 20" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M 40 70 L 60 70" stroke="white" strokeWidth="5" strokeLinecap="round"/>
  </svg>
);

export default YanisKoulchiIcon;
