import React from 'react';

const GameIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 40 L 20 60 L 40 60 L 40 80 L 60 80 L 60 60 L 80 60 L 80 40 L 60 40 L 60 20 L 40 20 L 40 40 Z" fill="#3498db"/>
    <circle cx="65" cy="35" r="5" fill="#e74c3c"/>
    <circle cx="70" cy="50" r="5" fill="#f1c40f"/>
  </svg>
);

export default GameIcon;
