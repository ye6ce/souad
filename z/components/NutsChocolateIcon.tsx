import React from 'react';

const NutsChocolateIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="20" width="60" height="60" rx="10" fill="#6D4C41"/>
    <ellipse cx="35" cy="40" rx="8" ry="5" transform="rotate(-30 35 40)" fill="#D4AC0D"/>
    <ellipse cx="65" cy="30" rx="8" ry="5" transform="rotate(45 65 30)" fill="#D4AC0D"/>
    <ellipse cx="40" cy="65" rx="8" ry="5" transform="rotate(20 40 65)" fill="#D4AC0D"/>
    <ellipse cx="70" cy="60" rx="8" ry="5" transform="rotate(-10 70 60)" fill="#D4AC0D"/>
  </svg>
);

export default NutsChocolateIcon;
