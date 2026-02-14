import React from 'react';

const TulipIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M40 95 L40 40 C40 30 50 20 60 20 C70 20 80 30 80 40 L80 95 Z" fill="#e74c3c" transform="rotate(-10 50 50)"/>
    <path d="M60 95 L60 40 C60 30 50 20 40 20 C30 20 20 30 20 40 L20 95 Z" fill="#c0392b" transform="rotate(10 50 50)"/>
    <path d="M50 95 L50 30 C50 15 40 5 50 5 C60 5 50 15 50 30 Z" fill="#e74c3c" />
    <path d="M45 95 L55 95 L55 40 L45 40 Z" fill="#27ae60" />
    <path d="M48 95 L52 95 L52 35 L48 35 Z" fill="#2ecc71" />
  </svg>
);

export default TulipIcon;
