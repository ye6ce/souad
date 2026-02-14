import React from 'react';

const AdventureIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 80 L 50 20 L 80 80 Z" fill="#2ecc71"/>
    <path d="M 35 80 L 50 50 L 65 80 Z" fill="#27ae60"/>
    <circle cx="50" cy="15" r="5" fill="white"/>
  </svg>
);

export default AdventureIcon;
