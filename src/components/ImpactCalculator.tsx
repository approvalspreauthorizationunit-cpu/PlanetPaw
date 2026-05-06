import React, { useState } from 'react';
import NaturalLogo from './NaturalLogo';

export default function ImpactCalculator() {
  const [bottles, setBottles] = useState(10);
  
  const annualBottles = bottles * 52;
  const co2Saved = (annualBottles * 0.082).toFixed(1);
  const treesPlanted = Math.max(1, Math.round(parseFloat(co2Saved) / 21));

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-green-light/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
        <NaturalLogo className="w-48 h-48 text-green-dark" />
      </div>
      
      <div className="relative z-10">
        <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
          🌱 Calculate Your Impact
        </h3>
        
        <div className="mb-8">
          <label className="block text-gray-700 font-medium mb-3">
            How many plastic bottles do you use per week?
          </label>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="1" 
              max="50" 
              value={bottles} 
              onChange={(e) => setBottles(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-mid"
            />
            <span className="font-bold text-xl text-green-dark w-12 text-center">{bottles}</span>
          </div>
        </div>

        <div className="bg-soft-cream rounded-xl p-6 space-y-3 text-gray-800">
          <p>You currently use: <strong className="font-bold">{bottles} bottles/week</strong></p>
          <p className="text-gray-500 ml-4">→ That's {annualBottles} per year</p>
          <p className="ml-4">→ Switching to NATURAL saves: <strong className="text-green-dark">{co2Saved} kg of CO₂</strong> annually</p>
          <p className="ml-4 mt-2 font-medium">✨ Equivalent to planting <strong>{treesPlanted} trees 🌳</strong></p>
        </div>
      </div>
    </div>
  );
}
