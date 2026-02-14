import React from 'react';

const PatienceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 20 80 L 80 80" stroke="#bdc3c7" strokeWidth="8" strokeLinecap="round"/>
    <path d="M 50 20 L 50 70" stroke="#3498db" strokeWidth="6" strokeLinecap="round">
        <animate attributeName="stroke-dasharray" values="0 50; 50 0" dur="2s" repeatCount="indefinite" />
    </path>
    <path d="M 50,20 C 45,15 40,20 50,30 C 60,20 55,15 50,20 Z" fill="#e74c3c"/>
  </svg>
);

export default PatienceIcon;
