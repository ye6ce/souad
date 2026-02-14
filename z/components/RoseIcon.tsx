import React from 'react';

const RoseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M50,15 C35,15 25,30 25,45 C25,65 50,95 50,95 C50,95 75,65 75,45 C75,30 65,15 50,15 Z" fill="#c0392b"/>
    <path d="M50,20 C40,20 35,30 35,45 C35,60 50,85 50,85 C50,85 65,60 65,45 C65,30 60,20 50,20 Z" fill="#e74c3c"/>
    <path d="M50,25 C45,25 42,32 42,45 C42,55 50,75 50,75 C50,75 58,55 58,45 C58,32 55,25 50,25 Z" fill="#c0392b"/>
    <path d="M50,30 C48,30 46,35 46,45 C46,52 50,65 50,65 C50,65 54,52 54,45 C54,35 52,30 50,30 Z" fill="#e74c3c"/>
    <path d="M50,5 C55,15 65,20 70,25 C65,15 55,10 50,5 Z" fill="#27ae60" transform="rotate(20, 50, 50)"/>
    <path d="M50,5 C45,15 35,20 30,25 C35,15 45,10 50,5 Z" fill="#2ecc71" transform="rotate(-20, 50, 50)"/>
  </svg>
);

export default RoseIcon;
