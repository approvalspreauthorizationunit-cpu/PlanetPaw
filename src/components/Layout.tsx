import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, ArrowLeft, Facebook, Instagram, Youtube, Video } from 'lucide-react';
import NaturalLogo from './NaturalLogo';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';
  const isTransparentOnDark = false; // Disabled since we are using a light nature image now

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-30 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm shadow-[0_2px_20px_rgba(45,80,22,0.15)] py-4' 
            : 'bg-white/50 backdrop-blur-sm py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            <div className="flex items-center gap-4">
              {/* Back Button */}
              {!isHome && (
                <button 
                  onClick={() => navigate(-1)} 
                  className="p-1.5 md:p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-700"
                  aria-label="Go back"
                >
                  <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}

              {/* Logo */}
              <Link to="/" className={`flex items-center gap-2 group shrink-0 text-green-dark`}>
                <NaturalLogo className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" />
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tighter uppercase">Natural</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              <Link to="/" className={`transition-colors text-gray-800 hover:text-green-mid`}>Home</Link>
              <Link to="/shop" className={`transition-colors text-gray-800 hover:text-green-mid`}>Shop</Link>
              <Link to="/about" className={`transition-colors text-gray-800 hover:text-green-mid`}>About</Link>
              <Link to="/contact" className={`transition-colors text-gray-800 hover:text-green-mid`}>Contact</Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <Link 
                to="/shop" 
                className={`hidden md:block px-5 py-2 rounded-full font-medium transition-colors bg-green-mid text-white hover:bg-green-dark`}
              >
                Shop Now
              </Link>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className={`relative p-2 transition-colors text-gray-800 hover:text-green-mid`}
                aria-label="Cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-earth-brown text-white text-xs font-bold flex items-center justify-center rounded-full transform translate-x-1 -translate-y-1 border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button 
                className={`md:hidden p-2 text-gray-800`}
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden flex flex-col px-6 py-8">
          <div className="flex justify-between items-center mb-12">
            <span className="font-serif text-2xl font-bold text-green-dark flex items-center gap-2">
               <NaturalLogo className="w-6 h-6" /> NATURAL
            </span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X className="w-8 h-8 text-gray-800" />
            </button>
          </div>
          
          <div className="flex flex-col space-y-6 text-2xl font-serif text-center">
            <Link to="/" className="text-gray-800 hover:text-green-mid">Home</Link>
            <Link to="/shop" className="text-gray-800 hover:text-green-mid">Shop</Link>
            <Link to="/about" className="text-gray-800 hover:text-green-mid">About</Link>
            <Link to="/shipping" className="text-gray-800 hover:text-green-mid">Shipping</Link>
            <Link to="/contact" className="text-gray-800 hover:text-green-mid">Contact</Link>
          </div>
        </div>
      )}

      {/* Real Cart Drawer */}
      <CartDrawer />
    </>
  );
}

export function Footer() {
  const [socialLinks, setSocialLinks] = useState({
    facebookUrl: '',
    instagramUrl: '',
    tiktokUrl: '',
    youtubeUrl: ''
  });

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'config'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSocialLinks({
          facebookUrl: data.facebookUrl || '',
          instagramUrl: data.instagramUrl || '',
          tiktokUrl: data.tiktokUrl || '',
          youtubeUrl: data.youtubeUrl || ''
        });
      }
    });
    return () => unsub();
  }, []);

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-gray-600">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-green-dark mb-4">
            <NaturalLogo className="w-6 h-6" />
            <span className="font-serif text-2xl font-bold uppercase tracking-tighter">Natural</span>
          </Link>
          <p className="text-sm">A Small Choices Create A Better World.</p>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-900 mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-green-mid">Home</Link></li>
            <li><Link to="/shop" className="hover:text-green-mid">Shop</Link></li>
            <li><Link to="/about" className="hover:text-green-mid">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-green-mid">Contact</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-900 mb-4 uppercase tracking-wider text-sm">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/support" className="hover:text-green-mid">Help & Support</Link></li>
            <li><Link to="/shipping" className="hover:text-green-mid">Shipping & Returns</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-green-mid">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service" className="hover:text-green-mid">Terms of Service</Link></li>
            <li><Link to="/faq" className="hover:text-green-mid">FAQ</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-900 mb-4 uppercase tracking-wider text-sm">Connect</h4>
          <div className="flex space-x-4 mb-4">
             {socialLinks.facebookUrl && (
               <a href={socialLinks.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-green-light hover:text-white transition-colors">
                 <Facebook className="w-5 h-5" />
               </a>
             )}
             {socialLinks.instagramUrl && (
               <a href={socialLinks.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-green-light hover:text-white transition-colors">
                 <Instagram className="w-5 h-5" />
               </a>
             )}
             {socialLinks.tiktokUrl && (
               <a href={socialLinks.tiktokUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-green-light hover:text-white transition-colors">
                 <Video className="w-5 h-5" />
               </a>
             )}
             {socialLinks.youtubeUrl && (
               <a href={socialLinks.youtubeUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-green-light hover:text-white transition-colors">
                 <Youtube className="w-5 h-5" />
               </a>
             )}
             {!socialLinks.facebookUrl && !socialLinks.instagramUrl && !socialLinks.tiktokUrl && !socialLinks.youtubeUrl && (
                 <span className="text-sm italic text-gray-400">Links not configured</span>
             )}
          </div>
          <div className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-2 inline-block rounded-md border border-gray-200">
            🔒 Secured by PayPal
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">© {new Date().getFullYear()} Natural. All rights reserved.</p>
        <p className="text-sm font-medium flex items-center gap-2 text-green-dark">
          🌍 We plant 1 tree for every order placed.
        </p>
      </div>
    </footer>
  );
}
