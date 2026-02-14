import React from 'react';

const TacosIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 80 C 20 40, 80 40, 80 80" fill="#f1c40f"/>
    <rect x="25" y="45" width="50" height="10" fill="#2ecc71"/>
    <rect x="30" y="55" width="40" height="10" fill="#e74c3c"/>
  </svg>
);

export default TacosIcon;
