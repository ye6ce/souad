import React from 'react';

const BaliIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <path d="M 20 80 C 40 60, 60 60, 80 80 L 80 90 L 20 90 Z" fill="#3498db"/>
        <path d="M 50 20 C 40 40, 60 40, 50 20 L 50 60 Z" stroke="#e67e22" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <circle cx="50" cy="15" r="10" fill="#f1c40f"/>
    </svg>
);

export default BaliIcon;
