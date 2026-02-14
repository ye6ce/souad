import React from 'react';

const JustTalkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20,20 C 5,20 5,45 20,45 L 30,45 L 20,55 Z" fill="#2ecc71"/>
    <path d="M 80,50 C 95,50 95,75 80,75 L 70,75 L 80,85 Z" fill="#3498db"/>
    <path d="M 50,35 C 45,30 40,35 50,45 C 60,35 55,30 50,35 Z" fill="#e74c3c"/>
  </svg>
);

export default JustTalkIcon;
