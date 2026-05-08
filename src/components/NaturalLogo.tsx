import React from 'react';

export default function NaturalLogo({ className = "w-8 h-8", color = "currentColor" }: { className?: string, color?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Stem */}
      <path d="M50 95 C 50 80, 55 60, 50 45" />
      {/* Leaves */}
      <path d="M51 68 C 35 60, 20 70, 20 70 C 30 50, 48 60, 51 68" />
      <path d="M50 80 C 65 75, 80 85, 80 85 C 70 65, 52 75, 50 80" />
      {/* Petals */}
      <path d="M50 45 C 20 45, 20 10, 20 10 C 35 30, 50 35, 50 45 Z" fill={color} fillOpacity="0.1" />
      <path d="M50 45 C 80 45, 80 10, 80 10 C 65 30, 50 35, 50 45 Z" fill={color} fillOpacity="0.1" />
      <path d="M50 45 C 40 25, 50 5, 50 5 C 60 25, 50 45, 50 45 Z" fill={color} fillOpacity="0.2" />
      {/* Stamen */}
      <path d="M48 40 L 43 25 M 52 40 L 57 25 M 50 40 L 50 22" strokeWidth="2" />
      <circle cx="43" cy="25" r="1.5" fill={color} stroke="none" />
      <circle cx="57" cy="25" r="1.5" fill={color} stroke="none" />
      <circle cx="50" cy="22" r="1.5" fill={color} stroke="none" />
    </svg>
  );
}

