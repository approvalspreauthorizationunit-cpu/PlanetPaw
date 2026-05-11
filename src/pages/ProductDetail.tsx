import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { toFrontendProduct, DropProduct } from '../lib/DropShippingService';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { ChevronRight, Star, Minus, Plus, ShoppingCart, Leaf } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  useEffect(() => {
    if (!id) return;
    getDoc(doc(db, 'products', id)).then(docSnap => {
      if (docSnap.exists()) {
        const data = docSnap.data() as DropProduct;
        const frontendProd = toFrontendProduct({ ...data, id: docSnap.id }) as any;
        setProduct(frontendProd);
        if (frontendProd.images && frontendProd.images.length > 0) {
          setActiveImage(frontendProd.images[0]);
        } else {
          setActiveImage(frontendProd.image);
        }
      }
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <div className="pt-32 pb-24 text-center min-h-[60vh]">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="text-3xl font-serif font-bold mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-green-dark hover:underline">Return to Shop</Link>
      </div>
    );
  }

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
    
    const validImages = product.images?.filter(Boolean) || [product.image];
    if (validImages.length <= 1) return;

    let currentIndex = validImages.indexOf(activeImage || product.image);
    if (currentIndex === -1) currentIndex = 0;

    if (isLeftSwipe) {
      setActiveImage(validImages[(currentIndex + 1) % validImages.length]);
      setActiveTab('description');
    }
    if (isRightSwipe) {
      setActiveImage(validImages[currentIndex === 0 ? validImages.length - 1 : currentIndex - 1]);
      setActiveTab('description');
    }
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  const getEmbedUrl = (url: string) => {
    try {
      if (!url) return null;
      let videoId = '';
      if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split('?')[0];
      } else if (url.includes('youtube.com/watch')) {
        const urlObj = new URL(url);
        videoId = urlObj.searchParams.get('v') || '';
      }
      if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    } catch (e) {
      // Ignore
    }
    return null;
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in">
      {/* Breadcrumb */}
      <nav className="flex text-sm text-gray-500 mb-8 items-center gap-2">
        <Link to="/" className="hover:text-green-dark">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/shop" className="hover:text-green-dark">Shop</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="capitalize">{product.category.replace('-', ' ')}</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
        {/* Left: Images */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-y-auto w-full md:w-24 shrink-0 no-scrollbar pb-2 md:pb-0">
            {product.images?.filter(Boolean).map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => { setActiveImage(img); setActiveTab('description'); }}
                className={`aspect-square w-20 md:w-full shrink-0 rounded-xl overflow-hidden border-2 cursor-pointer transition-all
                  ${activeImage === img && activeTab !== 'video' ? 'border-green-mid opacity-100 scale-105' : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-300'}`}
              >
                <img src={img} alt={`thumbnail ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
            {product.video && (
              <div 
                onClick={() => setActiveTab('video')}
                className={`aspect-square w-20 md:w-full shrink-0 rounded-xl overflow-hidden border-2 flex items-center justify-center bg-gray-900 text-white cursor-pointer transition-all
                  ${activeTab === 'video' ? 'border-green-mid opacity-100 scale-105' : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-500'}`}
              >
                <span className="font-bold text-xs">VIDEO</span>
              </div>
            )}
          </div>

          {/* Main Image */}
          <div 
            className="aspect-square flex-1 rounded-2xl overflow-hidden bg-white border border-gray-100 relative group"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {product.badge && (
              <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-full text-sm font-bold text-white shadow-sm z-10
                ${product.badge === 'Best Seller' ? 'bg-green-mid' : 
                  product.badge === 'New' ? 'bg-blue-500' : 'bg-earth-brown'}`}>
                {product.badge}
              </div>
            )}
            {product.video && activeTab === 'video' ? (
              getEmbedUrl(product.video) ? (
                <iframe 
                  src={getEmbedUrl(product.video)!} 
                  className="w-full h-full object-cover"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video 
                  src={product.video} 
                  className="w-full h-full object-cover" 
                  controls 
                  autoPlay 
                  muted 
                />
              )
            ) : (
              <img 
                src={activeTab === 'video' ? product.image : (activeImage || product.image)} 
                alt={product.name} 
                className="w-full h-full object-cover origin-center hover:scale-105 transition-transform duration-700"
              />
            )}
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-6 cursor-pointer hover:opacity-80" onClick={() => setActiveTab('reviews')}>
            <div className="flex text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-gray-600 font-medium">{product.rating}</span>
            <span className="text-gray-400">({product.reviews} reviews)</span>
          </div>
          
          <div className="flex items-end gap-3 mb-8">
            <span className="text-4xl font-bold text-green-dark">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through mb-1">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <div className="inline-flex items-center gap-2 bg-[#e8f3e5] text-green-dark px-4 py-2 rounded-full font-medium text-sm w-fit mb-8 border border-green-light/30">
            🌍 {product.sustainability}
          </div>
          
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
              <div className="flex items-center justify-center border-2 border-gray-200 rounded-full bg-white h-14 w-full sm:w-auto">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-6 h-full hover:bg-gray-50 rounded-l-full text-gray-600 flex items-center justify-center"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-6 h-full hover:bg-gray-50 rounded-r-full text-gray-600 flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <button 
                onClick={handleAdd}
                className="w-full sm:flex-1 h-14 bg-green-dark hover:bg-green-mid text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg hover:shadow-xl"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>
            
            <ul className="space-y-3 text-sm text-gray-600 font-medium">
              <li className="flex items-center gap-2"><span className="text-green-mid">✓</span> Free shipping over $50</li>
              <li className="flex items-center gap-2"><span className="text-green-mid">✓</span> 30-day money-back guarantee</li>
              <li className="flex items-center gap-2"><span className="text-green-mid">✓</span> Ships in 100% plastic-free packaging</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200 pt-12">
        <div className="flex border-b border-gray-200 gap-8 mb-8">
          {['description', 'sustainability', 'reviews'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-lg font-serif font-bold capitalize border-b-2 transition-colors ${
                activeTab === tab ? 'border-green-dark text-green-dark' : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab} {tab === 'reviews' && `(${product.reviews})`}
            </button>
          ))}
        </div>
        
        <div className="min-h-[200px] text-gray-700 leading-relaxed text-lg max-w-4xl">
          {activeTab === 'description' && (
            <p className="animate-in fade-in">{product.description}</p>
          )}
          {activeTab === 'sustainability' && (
            <div className="animate-in fade-in space-y-4">
              <p><strong>Impact:</strong> {product.sustainability}</p>
              <p>By choosing this product, you are actively reducing global plastic pollution and supporting sustainable supply chains.</p>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="animate-in fade-in text-center py-8">
              <p className="italic text-gray-500 mb-4">Reviews load after verified purchase.</p>
              <button className="text-green-dark font-medium border border-green-dark px-6 py-2 rounded-full hover:bg-green-50 transition">
                Write a Review
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
