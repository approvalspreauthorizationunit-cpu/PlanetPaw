import React from 'react';

export default function NaturalLogo({ className = "w-8 h-8", color = "currentColor" }: { className?: string, color?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer unifying circle represents the Sacred Connection */}
      <circle cx="50" cy="50" r="42" strokeWidth="3" opacity="0.3" />
      
      {/* 
        The Trinity of Nature: 
        A continuous looping knot (Triquetra variant) 
        symbolizing the inseparable connection of Air, Earth, and Water 
      */}
      <path d="M 50 25 C 65 50, 75 70, 50 70 C 25 70, 35 50, 50 25 Z" />
      <path d="M 30 65 C 50 45, 75 35, 75 55 C 75 75, 45 65, 30 65 Z" />
      <path d="M 70 65 C 50 45, 25 35, 25 55 C 25 75, 55 65, 70 65 Z" />
      
      {/* Center core point */}
      <circle cx="50" cy="53" r="2" fill={color} stroke="none" />
    </svg>
  );
}
