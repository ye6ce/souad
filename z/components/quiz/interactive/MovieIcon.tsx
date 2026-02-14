import React from 'react';

const MovieIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="15" width="60" height="70" rx="5" fill="#4a4a4a"/>
    <rect x="25" y="20" width="50" height="50" fill="#ffffff"/>
    <circle cx="35" cy="80" r="4" fill="#f39c12"/>
    <circle cx="65" cy="80" r="4" fill="#f39c12"/>
    <path d="M 30 50 L 45 40 L 60 55 L 70 45" stroke="#e74c3c" strokeWidth="4" fill="none"/>
  </svg>
);

export default MovieIcon;
