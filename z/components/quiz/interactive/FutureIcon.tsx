import React from 'react';

const FutureIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 80 L 80 80 L 50 20 Z" fill="#2ecc71" />
    <path d="M 25 75 L 75 75 L 50 30 Z" fill="#27ae60" />
    <circle cx="50" cy="50" r="5" fill="white"/>
    <path d="M 50 50 L 50 25" stroke="white" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default FutureIcon;
