import React from 'react';
import { Product } from '../data/products';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star } from 'lucide-react';

export default function ProductCard({ product, viewMode = 'grid' }: { product: Product, viewMode?: 'grid' | 'list' }) {
  const { addToCart } = useCart();

  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-row">
        <Link to={`/product/${product.id}`} className="relative block overflow-hidden w-1/3 sm:w-1/4 min-w-[120px] aspect-square border-r border-gray-100 shrink-0">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-sm
              ${product.badge === 'Best Seller' ? 'bg-green-mid' : 
                product.badge === 'New' ? 'bg-blue-500' : 'bg-earth-brown'}`}>
              {product.badge}
            </div>
          )}
        </Link>
        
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
              onClick={() => addToCart(product.id)}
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
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden aspect-square border-b border-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm
            ${product.badge === 'Best Seller' ? 'bg-green-mid' : 
              product.badge === 'New' ? 'bg-blue-500' : 'bg-earth-brown'}`}>
            {product.badge}
          </div>
        )}
      </Link>
      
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
            onClick={() => addToCart(product.id)}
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
