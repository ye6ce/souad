import React from 'react';

const QuestionMarkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 40 20 C 40 10, 60 10, 60 25 C 60 35, 45 35, 45 50 L 55 50" stroke="#3498db" strokeWidth="10" fill="none" strokeLinecap="round"/>
    <circle cx="50" cy="70" r="8" fill="#3498db"/>
  </svg>
);

export default QuestionMarkIcon;
