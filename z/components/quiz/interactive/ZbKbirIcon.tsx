import React from 'react';

const ZbKbirIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 60,20 C 80,20 90,40 80,60 C 70,80 50,95 40,80 C 30,65 30,30 60,20 Z" fill="#8e44ad"/>
    <rect x="55" y="10" width="10" height="20" rx="5" fill="#27ae60"/>
    <path d="M 58 10 L 70 5" stroke="#2ecc71" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

export default ZbKbirIcon;
