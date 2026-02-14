import React from 'react';

const DarkChocolateIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="20" y="20" width="60" height="60" rx="10" fill="#3E2723"/>
    <rect x="25" y="25" width="22" height="22" rx="5" fill="#5D4037"/>
    <rect x="53" y="25" width="22" height="22" rx="5" fill="#5D4037"/>
    <rect x="25" y="53" width="22" height="22" rx="5" fill="#5D4037"/>
    <rect x="53" y="53" width="22" height="22" rx="5" fill="#5D4037"/>
  </svg>
);

export default DarkChocolateIcon;
