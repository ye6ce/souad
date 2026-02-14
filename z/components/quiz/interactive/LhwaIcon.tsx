import React from 'react';

const LhwaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M50,25 C25,25 25,60 50,60 C75,60 75,25 50,25 Z" fill="#e74c3c"/>
    <path d="M35,20 L25,10" stroke="#c0392b" strokeWidth="8" strokeLinecap="round"/>
    <path d="M65,20 L75,10" stroke="#c0392b" strokeWidth="8" strokeLinecap="round"/>
    <circle cx="40" cy="40" r="5" fill="white"/>
    <circle cx="60" cy="40" r="5" fill="white"/>
    <path d="M40 50 C 45 55, 55 55, 60 50" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M50,60 L50,70 L55,65 Z" fill="#c0392b"/>
  </svg>
);

export default LhwaIcon;
