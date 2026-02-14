import React from 'react';

const SupportIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 30 80 L 70 80" stroke="#95a5a6" strokeWidth="10" strokeLinecap="round"/>
    <path d="M 50 20 L 50 80" stroke="#3498db" strokeWidth="10" strokeLinecap="round"/>
    <path d="M 30 40 L 70 40" stroke="#3498db" strokeWidth="10" strokeLinecap="round"/>
    <path d="M50,20 C40,10 60,10 50,20" fill="#e74c3c"/>
  </svg>
);

export default SupportIcon;
