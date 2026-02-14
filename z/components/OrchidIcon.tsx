import React from 'react';

const OrchidIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M50 20 C 20 20, 20 60, 50 60 C 80 60, 80 20, 50 20" fill="#9b59b6" />
    <path d="M50 30 C 35 30, 35 55, 50 55 C 65 55, 65 30, 50 30" fill="#8e44ad" />
    <path d="M50 55 C 40 75, 60 75, 50 55" fill="#9b59b6" />
    <path d="M50 60 C 40 90, 20 80, 40 60" fill="#8e44ad" />
    <path d="M50 60 C 60 90, 80 80, 60 60" fill="#8e44ad" />
    <circle cx="50" cy="45" r="5" fill="#f1c40f"/>
  </svg>
);

export default OrchidIcon;
