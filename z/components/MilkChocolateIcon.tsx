import React from 'react';

const MilkChocolateIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="20" width="60" height="60" rx="10" fill="#795548"/>
    <path d="M 25,35 Q 50,20 75,35 T 25,35" fill="#A1887F" />
    <path d="M 25,65 Q 50,50 75,65 T 25,65" fill="#A1887F" />
  </svg>
);

export default MilkChocolateIcon;
