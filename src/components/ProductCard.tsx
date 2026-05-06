import React, { useState } from 'react';
import { Product } from '../data/products';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductCard({ product, viewMode = 'grid' }: { product: Product, viewMode?: 'grid' | 'list' }) {
  const { addToCart } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (images.length > 1) {
      if (isLeftSwipe) {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }
      if (isRightSwipe) {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-row">
        <div 
          className="relative block overflow-hidden w-1/3 sm:w-1/4 min-w-[120px] aspect-square border-r border-gray-100 shrink-0"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img 
              src={images[currentImageIndex]} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          {images.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-1 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <ChevronLeft className="w-4 h-4 text-gray-700" />
              </button>
              <button onClick={nextImage} className="absolute right-1 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </button>
            </>
          )}
          {product.badge && (
            <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-sm pointer-events-none z-10
              ${product.badge === 'Best Seller' ? 'bg-green-mid' : 
                product.badge === 'New' ? 'bg-blue-500' : 'bg-earth-brown'}`}>
              {product.badge}
            </div>
          )}
        </div>
        
        <div className="p-3 sm:p-5 flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-xs sm:text-sm text-yellow-500 mb-1 sm:mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
            ))}
            <span className="text-gray-500 ml-1">({product.reviews})</span>
          </div>
          
          <Link to={`/product/${product.id}`} className="block mb-2">
            <h3 className="font-serif text-base sm:text-lg lg:text-xl font-medium text-gray-900 group-hover:text-green-mid transition-colors hover:underline line-clamp-2">
              {product.name}
            </h3>
          </Link>
          
          <div className="mt-2 sm:mt-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base sm:text-lg text-gray-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-xs sm:text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            
            <button 
              onClick={() => addToCart(product)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-soft-cream flex items-center justify-center text-green-dark hover:bg-green-mid hover:text-white transition-colors border border-green-light/20 shadow-sm shrink-0"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 relative -left-0.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col">
      <div 
        className="relative block overflow-hidden aspect-square border-b border-gray-100"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={images[currentImageIndex]} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              {images.map((_, idx) => (
                <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </>
        )}
        {product.badge && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm pointer-events-none z-10
            ${product.badge === 'Best Seller' ? 'bg-green-mid' : 
              product.badge === 'New' ? 'bg-blue-500' : 'bg-earth-brown'}`}>
            {product.badge}
          </div>
        )}
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1 text-sm text-yellow-500 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
          ))}
          <span className="text-gray-500 ml-1">({product.reviews})</span>
        </div>
        
        <Link to={`/product/${product.id}`} className="block mb-2 flex-1">
          <h3 className="font-serif text-lg font-medium text-gray-900 group-hover:text-green-mid transition-colors hover:underline">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-10 h-10 rounded-full bg-soft-cream flex items-center justify-center text-green-dark hover:bg-green-mid hover:text-white transition-colors border border-green-light/20 shadow-sm"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5 relative -left-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
