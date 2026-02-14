import React from 'react';

const CookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 80 L 80 80 L 75 40 L 25 40 Z" fill="#bdc3c7"/>
    <rect x="18" y="78" width="64" height="10" rx="5" fill="#7f8c8d"/>
    <path d="M 50 15 A 10 10 0 0 1 50 35" stroke="#e67e22" strokeWidth="6" fill="none"/>
    <path d="M 40 20 A 10 10 0 0 1 40 40" stroke="#f1c40f" strokeWidth="6" fill="none"/>
    <path d="M 60 25 A 10 10 0 0 1 60 45" stroke="#e74c3c" strokeWidth="6" fill="none"/>
  </svg>
);

export default CookIcon;
