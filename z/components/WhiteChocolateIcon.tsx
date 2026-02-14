import React from 'react';

const WhiteChocolateIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="20" width="60" height="60" rx="10" fill="#F5EFE6"/>
    <circle cx="35" cy="35" r="8" fill="#E8DFD3" />
    <circle cx="65" cy="35" r="8" fill="#E8DFD3" />
    <circle cx="35" cy="65" r="8" fill="#E8DFD3" />
    <circle cx="65" cy="65" r="8" fill="#E8DFD3" />
  </svg>
);

export default WhiteChocolateIcon;
