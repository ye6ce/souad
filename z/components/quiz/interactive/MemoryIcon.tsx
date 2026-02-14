import React from 'react';

const MemoryIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="15" width="60" height="70" rx="5" fill="#f1c40f"/>
    <rect x="25" y="20" width="50" height="50" fill="#f39c12"/>
    <path d="M50,45 C45,40 40,45 50,55 C60,45 55,40 50,45 Z" fill="#e74c3c"/>
  </svg>
);

export default MemoryIcon;
