import React from 'react';

const TVSeriesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <rect x="15" y="25" width="70" height="50" rx="10" fill="#4a4a4a"/>
    <rect x="20" y="30" width="60" height="40" fill="#3498db"/>
    <rect x="40" y="80" width="20" height="5" fill="#4a4a4a"/>
    <path d="M 78 40 L 85 35" stroke="#4a4a4a" strokeWidth="4" strokeLinecap="round"/>
    <path d="M 78 60 L 85 65" stroke="#4a4a4a" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

export default TVSeriesIcon;
