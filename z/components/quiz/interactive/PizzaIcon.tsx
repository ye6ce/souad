import React from 'react';

const PizzaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M 15 85 L 50 15 L 85 85 C 70 95, 30 95, 15 85" fill="#f1c40f"/>
    <circle cx="40" cy="45" r="6" fill="#e74c3c"/>
    <circle cx="60" cy="65" r="6" fill="#e74c3c"/>
    <circle cx="35" cy="70" r="6" fill="#c0392b"/>
  </svg>
);

export default PizzaIcon;
