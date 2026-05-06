import React, { useState, useEffect } from 'react';
import { fetchActiveProducts, toFrontendProduct } from '../lib/DropShippingService';
import { Product } from '../data/products';
import ProductCard from '../components/ProductCard';
import AnimatedCounter from '../components/AnimatedCounter';
import ImpactCalculator from '../components/ImpactCalculator';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import NaturalLogo from '../components/NaturalLogo';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [emailSubscribed, setEmailSubscribed] = useState(false);

  useEffect(() => {
    fetchActiveProducts().then(prods => {
      setFeaturedProducts(prods.slice(0, 8).map(p => toFrontendProduct(p) as any));
      setTimeout(() => setLoading(false), 500);
    });
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailSubscribed(true);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-soft-cream flex flex-col items-center justify-center z-[100] transition-opacity duration-500">
        <NaturalLogo className="w-16 h-16 text-green-mid animate-spin-slow mb-6" />
        <h1 className="font-serif text-4xl font-bold tracking-tighter text-green-dark uppercase">Natural</h1>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 relative w-full">
      {/* Fixed High-Resolution Background Image Layer */}
      <div 
        className="fixed inset-0 w-full h-full z-0 pointer-events-none"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=100&w=3840&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Global minimal overlay to not obscure the high-res photo */}
      <div className="fixed inset-0 bg-white/10 pointer-events-none z-0" />

      {/* Hero Section */}
      <div className="relative min-h-[90vh] md:min-h-screen flex items-center z-10">
        <section className="relative w-full pt-24 pb-12 md:pt-40 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-2xl space-y-6 md:space-y-8 text-center md:text-left mx-auto md:mx-0 mt-12 md:mt-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-tight">
              Small Choices <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-600">Create A Better World.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-800 max-w-xl mx-auto md:mx-0 font-medium bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-sm">
              Eco-friendly essentials for everyday life — beautiful, affordable, and better for the Earth.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-4">
              <Link to="/shop" className="w-full sm:w-auto px-8 py-4 bg-green-dark hover:bg-green-mid text-white rounded-full font-bold text-lg transition-colors shadow-lg hover:shadow-xl">
                Shop Now
              </Link>
              <Link to="/about" className="w-full sm:w-auto px-8 py-4 bg-white/90 backdrop-blur-md border-2 border-green-dark text-green-dark rounded-full font-bold text-lg hover:bg-green-50 transition-colors">
                Our Mission
              </Link>
            </div>
            
            <div className="inline-flex items-center gap-2 justify-center md:justify-start font-semibold pt-4 mt-2 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/50 mx-auto md:mx-0 shadow-sm">
              <span className="text-yellow-600">⭐ 4.8/5</span> 
              <span className="text-gray-800 text-sm">from 12k+ happy customers</span>
              <span className="text-gray-400 mx-1">·</span> 
              <span className="text-green-700 text-sm">🌱 1% to reforestation</span>
            </div>
          </div>
        </section>
      </div>

      {/* Value Props */}
      <section className="relative z-10 bg-white/60 backdrop-blur-md py-16 border-y border-white/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <ShieldCheck className="w-12 h-12 text-green-mid mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">Eco-Certified</h3>
              <p className="text-gray-600 text-sm">Every product meets strict sustainability and quality standards.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center text-3xl mb-4">🌍</div>
              <h3 className="text-xl font-serif font-bold mb-2">Global Shipping</h3>
              <p className="text-gray-600 text-sm">Eco-friendly delivery to over 50+ countries worldwide.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center text-3xl mb-4">♻️</div>
              <h3 className="text-xl font-serif font-bold mb-2">Zero Waste</h3>
              <p className="text-gray-600 text-sm">Orders shipped in 100% plastic-free, compostable packaging.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <HeartHandshake className="w-12 h-12 text-earth-brown mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">1% for the Planet</h3>
              <p className="text-gray-600 text-sm">1% of sale funds global reforestation projects immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Counter & Impact */}
      <section className="relative z-10 bg-green-dark/85 backdrop-blur-md text-white py-16 md:py-24 overflow-hidden border-y border-green-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8 md:space-y-12">
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight">Together, we're making a measurable difference.</h2>
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
                  <div className="text-5xl bg-white/10 w-20 h-20 flex items-center justify-center rounded-2xl shrink-0">🌍</div>
                  <div>
                    <div className="text-4xl font-bold font-serif mb-1"><AnimatedCounter end={520000} suffix="+" /></div>
                    <div className="text-green-light font-medium uppercase tracking-wider text-sm">Plastic Items Prevented</div>
                  </div>
                </div>
              </div>
            </div>
            <ImpactCalculator />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 py-24 bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16 text-gray-900 drop-shadow-sm">What Our Community Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm border border-white p-8 rounded-2xl shadow-sm">
              <div className="flex text-yellow-500 mb-4">{'⭐⭐⭐⭐⭐'}</div>
              <p className="text-gray-800 italic mb-6 text-lg leading-relaxed">"I switched to Natural's beeswax wraps 6 months ago and haven't bought plastic wrap since. Amazing quality!"</p>
              <div className="font-medium text-gray-900">— Sarah M., California</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-white p-8 rounded-2xl shadow-sm">
              <div className="flex text-yellow-500 mb-4">{'⭐⭐⭐⭐⭐'}</div>
              <p className="text-gray-800 italic mb-6 text-lg leading-relaxed">"The bamboo toothbrush set is a staple in our house. Even my kids love them. Fast shipping, great compostable packaging."</p>
              <div className="font-medium text-gray-900">— James T., London</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-white p-8 rounded-2xl shadow-sm">
              <div className="flex text-yellow-500 mb-4">{'⭐⭐⭐⭐⭐'}</div>
              <p className="text-gray-800 italic mb-6 text-lg leading-relaxed">"Finally a pet brand that cares about the planet. My dog loves the toys and I love that they're biodegradable!"</p>
              <div className="font-medium text-gray-900">— Aisha K., Toronto</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
