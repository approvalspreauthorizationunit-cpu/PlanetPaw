import React from 'react';
import AnimatedCounter from '../components/AnimatedCounter';

export default function About() {
  return (
    <div className="animate-in fade-in">
      {/* Hero */}
      <section className="relative pt-32 pb-24 flex items-center justify-center min-h-[50vh] bg-green-dark">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=80" 
            alt="Forest canopy" 
            className="w-full h-full object-cover opacity-30 select-none pointer-events-none"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            We believe small changes create a better world.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Our Story</h2>
            <p className="text-lg text-gray-700 leading-relaxed font-serif italic">
              PlanetPaw was born from a simple frustration: why is it so hard to find everyday products that are both beautiful and kind to the Earth?
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We set out to change that — curating eco-friendly alternatives that don't compromise on quality or style. Every product we sell is chosen with one question in mind: <strong>Is this better for people and the planet?</strong>
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We are a team of environmentalists, designers, and pet lovers dedicated to accelerating the transition to a zero-waste lifestyle, one household at a time.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl">
             <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80" alt="Nature path" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-8 rounded-2xl bg-soft-cream">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-serif font-bold text-xl mb-3">Sustainability First</h3>
              <p className="text-gray-600">Considered at every step, from raw material to end-of-life disposal.</p>
            </div>
            <div className="p-8 rounded-2xl bg-soft-cream">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-serif font-bold text-xl mb-3">Quality Without Compromise</h3>
              <p className="text-gray-600">Eco-friendly doesn't mean less effective. We rigorously test everything.</p>
            </div>
            <div className="p-8 rounded-2xl bg-soft-cream">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="font-serif font-bold text-xl mb-3">Radical Transparency</h3>
              <p className="text-gray-600">We openly share our supply chain, materials, and exact environmental impact.</p>
            </div>
            <div className="p-8 rounded-2xl bg-soft-cream">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-serif font-bold text-xl mb-3">Community & Education</h3>
              <p className="text-gray-600">Empowering individuals through knowledge and accessible alternatives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-green-dark text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold mb-12">Our Pledges</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 font-medium text-lg text-green-light">
            <span className="flex items-center gap-2">🌍 1% for the Planet Member</span>
            <span className="flex items-center gap-2">📦 Plastic-Free Packaging</span>
            <span className="flex items-center gap-2">🚚 Carbon Neutral Shipping</span>
            <span className="flex items-center gap-2">🏢 B-Corp Aligned</span>
          </div>
        </div>
      </section>
    </div>
  );
}
