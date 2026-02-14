import React from 'react';

const ChillYanisIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <circle cx="50" cy="50" r="30" fill="#3498db"/>
    <circle cx="42" cy="45" r="5" fill="white"/>
    <circle cx="58" cy="45" r="5" fill="white"/>
    <path d="M 40 60 L 60 60" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M 65 35 L 80 30" stroke="#34495e" strokeWidth="6" strokeLinecap="round"/>
    <path d="M 78 31 L 88 31" stroke="#34495e" strokeWidth="6" strokeLinecap="round"/>
  </svg>
);

export default ChillYanisIcon;
