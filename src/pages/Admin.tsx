import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, getDoc, updateDoc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../lib/firebase';
import { DropOrder, DropProduct } from '../lib/DropShippingService';
import { products as sampleProducts } from '../data/products';

import { fallbackContents } from '../data/defaultContent';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'settings' | 'content'>('overview');
  
  // Data
  const [orders, setOrders] = useState<DropOrder[]>([]);
  const [products, setProducts] = useState<DropProduct[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [pageContent, setPageContent] = useState<string>('');
  const [selectedPageContent, setSelectedPageContent] = useState<string>('faq');
  
  // Modals
  const [selectedOrder, setSelectedOrder] = useState<DropOrder | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        fetchAdminData();
      } else {
        setIsAuthenticated(false);
      }
    });
    return () => unsub();
  }, []);

  const fetchAdminData = () => {
    // Listen to orders
    const qOrders = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubOrders = onSnapshot(qOrders, (snap) => {
      setOrders(snap.docs.map(d => ({ ...d.data(), id: d.id }) as DropOrder));
    }, (error) => {
      console.error("Orders listener error:", error);
      if (error.message.includes('permission-denied') || error.code === 'permission-denied') {
        alert("Access denied. Please ensure you are logged in with an authorized admin account.");
      }
    });

    const unsubProducts = onSnapshot(collection(db, 'products'), (snap) => {
      setProducts(snap.docs.map(d => ({ ...d.data(), id: d.id }) as DropProduct));
    }, (error) => {
      console.error("Products listener error:", error);
    });

    const unsubSettings = onSnapshot(doc(db, 'settings', 'config'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }
    }, (error) => {
      console.error("Settings listener error:", error);
    });

    return () => {
      unsubOrders();
      unsubProducts();
      unsubSettings();
    };
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      // We will rely on Firebase security rules to enforce admin
      setIsAuthenticated(true);
      fetchAdminData();
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await setDoc(doc(db, 'settings', 'config'), settings, { merge: true });
    alert("Settings saved!");
  };

  const openSupplierAndOrder = (order: DropOrder) => {
    order.items.forEach(item => {
      if(item.supplierLink && item.supplierLink !== '#') {
        window.open(item.supplierLink, '_blank');
      }
    });

    const address = `
      ${order.customer.name}
      ${order.shippingAddress.address1}
      ${order.shippingAddress.address2 || ''}
      ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}
      ${order.shippingAddress.country}
      Phone: ${order.customer.phone}
    `;
    navigator.clipboard.writeText(address.trim());
    alert('📋 Shipping address copied! Paste it in AliExpress checkout.');
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    await updateDoc(doc(db, 'orders', orderId), { status });
    setSelectedOrder(null);
  };

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const defaultProduct: Partial<DropProduct> = {
    name: '',
    category: 'All',
    description: '',
    myPrice: 0,
    supplierPrice: 0,
    shippingCost: 0,
    supplierLink: '',
    supplierName: '',
    images: ['', '', '', '', ''],
    video: '',
    isActive: true,
  };
  const [productForm, setProductForm] = useState<Partial<DropProduct>>(defaultProduct);

  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm(defaultProduct);
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (product: DropProduct) => {
    setEditingProductId(product.id!);
    const images = [...(product.images || [])];
    while (images.length < 5) images.push('');
    setProductForm({ ...product, images });
    setIsProductModalOpen(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
        alert('Product deleted successfully');
      } catch (err) {
        console.error(err);
        alert('Failed to delete product');
      }
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData: any = {
        ...productForm,
        profit: parseFloat(((productForm.myPrice || 0) - (productForm.supplierPrice || 0) - (productForm.shippingCost || 0)).toFixed(2)),
        images: productForm.images?.filter(img => img.trim() !== '') || [], // Remove empty images
        updatedAt: serverTimestamp(),
      };
      
      if (editingProductId) {
        await updateDoc(doc(db, 'products', editingProductId), productData);
        alert("Product updated successfully!");
      } else {
        productData.createdAt = serverTimestamp();
        const newDocRef = doc(collection(db, 'products'));
        await setDoc(newDocRef, productData);
        alert("Product added successfully!");
      }
      
      setIsProductModalOpen(false);
      setProductForm(defaultProduct);
    } catch (error) {
      console.error("Error saving product: ", error);
      alert("Failed to save product.");
    }
  };

  const seedSampleProducts = async () => {
    for (const p of sampleProducts) {
      const sp = p.supplierPrice || p.price * 0.25;
      const finalPrice = p.price * 1.5; // Increase original price by 50%
      await setDoc(doc(db, 'products', p.id.toString()), {
        name: p.name,
        category: p.category,
        description: p.description,
        myPrice: parseFloat(finalPrice.toFixed(2)),
        supplierPrice: sp,
        profit: parseFloat((finalPrice - sp).toFixed(2)),
        supplierLink: p.supplierLink || 'https://aliexpress.com/item/sample',
        supplierName: 'Alibaba',
        images: [p.image || 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&q=80'],
        video: '',
        badge: p.badge || null,
        rating: p.rating,
        reviews: p.reviews,
        sustainability: p.sustainability,
        isActive: true,
      });
    }
    alert("Scaffolded new products with 50% price increase on supplier cost to Firebase!");
    
    // Refresh the page to show new products
    window.location.reload();
  };

  const handleSavePageContent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'content', selectedPageContent), { text: pageContent });
      alert("Content saved successfully!");
    } catch (error) {
      console.error("Error saving content:", error);
      alert("Failed to save content.");
    }
  };

  useEffect(() => {
    if (activeTab === 'content') {
      const fetchContent = async () => {
        const docRef = doc(db, 'content', selectedPageContent);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().text) {
          setPageContent(docSnap.data().text);
        } else {
          setPageContent(fallbackContents[selectedPageContent] || '');
        }
      };
      fetchContent();
    }
  }, [activeTab, selectedPageContent]);

  if (!isAuthenticated) {
    return (
      <div className="pt-40 min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center">
          <h2 className="text-2xl font-bold font-serif text-green-dark mb-6">Natural Admin</h2>
          <button onClick={handleLogin} className="w-full py-3 bg-green-dark text-white rounded-lg font-bold">Login with Google</button>
        </div>
      </div>
    );
  }

  // overview stats
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalProfit = orders.reduce((sum, o) => sum + o.totalProfit, 0);
  const newOrdersCount = orders.filter(o => o.status === 'pending').length;

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-6rem)] p-4 flex flex-col gap-2">
        <button onClick={() => setActiveTab('overview')} className={`text-left px-4 py-3 rounded-lg font-medium ${activeTab === 'overview' ? 'bg-green-50 text-green-dark' : 'text-gray-600'}`}>📊 Overview</button>
        <button onClick={() => setActiveTab('orders')} className={`text-left px-4 py-3 rounded-lg font-medium ${activeTab === 'orders' ? 'bg-green-50 text-green-dark' : 'text-gray-600'}`}>📦 Orders {newOrdersCount > 0 && <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{newOrdersCount}</span>}</button>
        <button onClick={() => setActiveTab('products')} className={`text-left px-4 py-3 rounded-lg font-medium ${activeTab === 'products' ? 'bg-green-50 text-green-dark' : 'text-gray-600'}`}>🛍️ Products</button>
        <button onClick={() => setActiveTab('content')} className={`text-left px-4 py-3 rounded-lg font-medium ${activeTab === 'content' ? 'bg-green-50 text-green-dark' : 'text-gray-600'}`}>📄 Terms Content</button>
        <button onClick={() => setActiveTab('settings')} className={`text-left px-4 py-3 rounded-lg font-medium ${activeTab === 'settings' ? 'bg-green-50 text-green-dark' : 'text-gray-600'}`}>⚙️ Settings</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-8">
        
        {activeTab === 'overview' && (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm"><div className="text-gray-500 text-sm">Total Orders</div><div className="text-3xl font-bold">{orders.length}</div></div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm"><div className="text-gray-500 text-sm">New Orders</div><div className="text-3xl font-bold text-red-600">🔴 {newOrdersCount}</div></div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm"><div className="text-gray-500 text-sm">Total Sales</div><div className="text-3xl font-bold text-green-700">${totalSales.toFixed(2)}</div></div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm"><div className="text-gray-500 text-sm">Net Profit</div><div className="text-3xl font-bold text-green-700">${totalProfit.toFixed(2)}</div></div>
            </div>
            <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr><th className="px-6 py-3 text-gray-500 font-medium">Order</th><th className="px-6 py-3 text-gray-500 font-medium">Customer</th><th className="px-6 py-3 text-gray-500 font-medium">Status</th><th className="px-6 py-3 text-gray-500 font-medium">Profit</th></tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(o => (
                    <tr key={o.id} className="border-b border-gray-50 cursor-pointer hover:bg-gray-50" onClick={() => { setSelectedOrder(o); setActiveTab('orders'); }}>
                      <td className="px-6 py-4 font-medium">{o.orderNumber}</td>
                      <td className="px-6 py-4">{o.customer.name}</td>
                      <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-bold ${o.status === 'pending' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{o.status.toUpperCase()}</span></td>
                      <td className="px-6 py-4 text-green-700">${o.totalProfit.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Orders</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-x-auto border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-gray-500 font-medium">Order #</th>
                    <th className="px-6 py-3 text-gray-500 font-medium">Customer</th>
                    <th className="px-6 py-3 text-gray-500 font-medium">Total</th>
                    <th className="px-6 py-3 text-gray-500 font-medium">Profit</th>
                    <th className="px-6 py-3 text-gray-500 font-medium">Status</th>
                    <th className="px-6 py-3 text-gray-500 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} onClick={() => setSelectedOrder(o)} className="border-b border-gray-50 cursor-pointer hover:bg-green-50/50">
                      <td className="px-6 py-4 font-medium">{o.orderNumber}</td>
                      <td className="px-6 py-4">{o.customer.name}</td>
                      <td className="px-6 py-4">${o.total.toFixed(2)}</td>
                      <td className="px-6 py-4 font-bold text-green-700">${o.totalProfit.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${o.status === 'pending' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{o.status.toUpperCase()}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{new Date(o.createdAt?.toDate?.() || Date.now()).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold font-serif">Products</h2>
              <div className="flex gap-4">
                <button onClick={openAddProductModal} className="px-4 py-2 bg-green-dark text-white rounded-lg font-bold">➕ Add Product</button>
                <button onClick={seedSampleProducts} className="px-4 py-2 bg-green-100 text-green-dark rounded-lg font-bold">Seed Sample Products</button>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-x-auto border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr><th className="px-6 py-3 text-gray-500 font-medium">Image</th><th className="px-6 py-3 text-gray-500 font-medium">Name</th><th className="px-6 py-3 text-gray-500 font-medium">Price</th><th className="px-6 py-3 text-gray-500 font-medium">Supplier Cost</th><th className="px-6 py-3 text-gray-500 font-medium">Shipping Cost</th><th className="px-6 py-3 text-gray-500 font-medium">Profit</th><th className="px-6 py-3 text-gray-500 font-medium">Supplier Link</th><th className="px-6 py-3 text-gray-500 font-medium">Status</th><th className="px-6 py-3 text-gray-500 font-medium text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} className="border-b border-gray-50">
                      <td className="px-6 py-4"><img src={p.images?.[0]} className="w-10 h-10 object-cover rounded" /></td>
                      <td className="px-6 py-4 font-medium max-w-xs truncate">{p.name}</td>
                      <td className="px-6 py-4">${p.myPrice}</td>
                      <td className="px-6 py-4 text-red-600">${p.supplierPrice}</td>
                      <td className="px-6 py-4 text-orange-600">${p.shippingCost || 0}</td>
                      <td className="px-6 py-4 font-bold text-green-700">${p.profit}</td>
                      <td className="px-6 py-4 max-w-[150px] truncate"><a href={p.supplierLink} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Link</a></td>
                      <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-bold ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{p.isActive ? 'Active' : 'Hidden'}</span></td>
                      <td className="px-6 py-4 text-right flex gap-2 justify-end">
                        <button onClick={() => openEditProductModal(p)} className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">Edit</button>
                        <button onClick={() => handleDeleteProduct(p.id!)} className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold font-serif mb-6">Settings</h2>
            <form onSubmit={handleSaveSettings} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Store Name</label>
                <input value={settings.storeName || ''} onChange={e => setSettings({...settings, storeName: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Make.com Webhook URL (For order alerts)</label>
                <input type="url" value={settings.makeWebhookUrl || ''} onChange={e => setSettings({...settings, makeWebhookUrl: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://hook.make.com/..." />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Admin Owner Email (Google Login)</label>
                <input type="email" value={settings.ownerEmail || ''} onChange={e => setSettings({...settings, ownerEmail: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="admin@example.com" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Facebook URL</label>
                  <input type="url" value={settings.facebookUrl || ''} onChange={e => setSettings({...settings, facebookUrl: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://facebook.com/..." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Instagram URL</label>
                  <input type="url" value={settings.instagramUrl || ''} onChange={e => setSettings({...settings, instagramUrl: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://instagram.com/..." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">TikTok URL</label>
                  <input type="url" value={settings.tiktokUrl || ''} onChange={e => setSettings({...settings, tiktokUrl: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://tiktok.com/@..." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">YouTube URL</label>
                  <input type="url" value={settings.youtubeUrl || ''} onChange={e => setSettings({...settings, youtubeUrl: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://youtube.com/..." />
                </div>
              </div>
              <button type="submit" className="px-6 py-3 bg-green-dark text-white rounded-lg font-bold">Save Settings</button>
            </form>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold font-serif mb-6">Terms Content</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="mb-6 flex gap-2 flex-wrap">
                {['faq', 'support', 'shipping-returns', 'privacy-policy', 'terms-of-service'].map((pageId) => (
                  <button 
                    key={pageId}
                    onClick={() => setSelectedPageContent(pageId)}
                    className={`px-4 py-2 rounded font-medium ${selectedPageContent === pageId ? 'bg-green-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {pageId.replace('-', ' ').toUpperCase()}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSavePageContent} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Markdown Content for: <span className="text-green-dark font-mono">{selectedPageContent}</span>
                  </label>
                  <textarea 
                    value={pageContent} 
                    onChange={(e) => setPageContent(e.target.value)} 
                    rows={15}
                    className="w-full px-4 py-3 border rounded-lg font-mono text-sm"
                    placeholder="Enter support markdown content here..."
                  />
                </div>
                <button type="submit" className="px-6 py-3 bg-green-dark text-white rounded-lg font-bold">
                  Save Document
                </button>
              </form>
            </div>
          </div>
        )}

      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold">Order #{selectedOrder.orderNumber}</h2>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${selectedOrder.status === 'pending' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>{selectedOrder.status.toUpperCase()}</span>
                <button onClick={() => setSelectedOrder(null)} className="text-gray-500 hover:text-black">✕</button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-2">👤 Customer Info</h3>
                  <p className="font-medium">{selectedOrder.customer.name}</p>
                  <p>{selectedOrder.customer.email}</p>
                  <p>{selectedOrder.customer.phone}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-2">📍 Shipping Address</h3>
                  <p>{selectedOrder.shippingAddress.fullName}</p>
                  <p>{selectedOrder.shippingAddress.address1}</p>
                  {selectedOrder.shippingAddress.address2 && <p>{selectedOrder.shippingAddress.address2}</p>}
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}</p>
                  <p>{selectedOrder.shippingAddress.country}</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-2">🛍️ Items Ordered</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  {selectedOrder.items.map((it, i) => (
                    <div key={i} className="p-3 border-b flex justify-between bg-gray-50">
                      <div>
                        <span className="font-medium">{it.productName} x{it.quantity}</span>
                        <div className="text-xs text-gray-500 mt-1">Paid: ${it.myPrice} — AliExpress: ${it.supplierPrice}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${it.myPrice * it.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-2">💰 Financial Summary</h3>
                <div className="flex justify-between mb-1"><span>Customer Paid:</span> <span>${selectedOrder.total.toFixed(2)}</span></div>
                <div className="flex justify-between mb-1 text-red-600"><span>Supplier Cost:</span> <span>-${selectedOrder.totalSupplierCost.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-lg text-green-700 mt-2 pt-2 border-t border-green-200"><span>Your Profit:</span> <span>${selectedOrder.totalProfit.toFixed(2)} ✅</span></div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex flex-col items-center">
                <h3 className="font-bold text-blue-800 mb-2">🔗 Supplier Actions</h3>
                <button onClick={() => openSupplierAndOrder(selectedOrder)} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg w-full flex items-center justify-center gap-2">
                  🛒 Open AliExpress & Copy Address
                </button>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-4">📝 Update Order Status</h3>
                <div className="flex gap-2">
                  <button onClick={() => updateOrderStatus(selectedOrder.id!, 'ordered')} className="flex-1 py-2 bg-yellow-100 text-yellow-800 font-bold rounded">Mark as ORDERED</button>
                  <button onClick={() => updateOrderStatus(selectedOrder.id!, 'shipped')} className="flex-1 py-2 bg-blue-100 text-blue-800 font-bold rounded">Mark as SHIPPED</button>
                  <button onClick={() => updateOrderStatus(selectedOrder.id!, 'delivered')} className="flex-1 py-2 bg-green-100 text-green-800 font-bold rounded">Mark as DELIVERED</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0 z-10">
              <h2 className="text-xl font-bold">{editingProductId ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsProductModalOpen(false)} className="text-gray-500 hover:text-black">✕</button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <input 
                  type="checkbox" 
                  id="isActive" 
                  checked={productForm.isActive} 
                  onChange={e => setProductForm({...productForm, isActive: e.target.checked})}
                  className="w-5 h-5 text-green-600 rounded"
                />
                <label htmlFor="isActive" className="text-sm font-bold text-gray-700">Display this product in store (Active)</label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
                  <input required value={productForm.name || ''} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                  <select required value={productForm.category || ''} onChange={e => setProductForm({...productForm, category: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                    <option value="Kitchen">Kitchen</option>
                    <option value="Personal Care">Personal Care</option>
                    <option value="Pet">Pet</option>
                    <option value="Essentials">Essentials</option>
                    <option value="All">All</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <textarea required value={productForm.description || ''} onChange={e => setProductForm({...productForm, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg" rows={3}></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Price (Sale to Customer) ($)</label>
                  <input type="number" step="0.01" required value={productForm.myPrice || 0} onChange={e => setProductForm({...productForm, myPrice: parseFloat(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Supplier Cost ($)</label>
                  <input type="number" step="0.01" required value={productForm.supplierPrice || 0} onChange={e => setProductForm({...productForm, supplierPrice: parseFloat(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Shipping Cost ($)</label>
                  <input type="number" step="0.01" value={productForm.shippingCost || 0} onChange={e => setProductForm({...productForm, shippingCost: parseFloat(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Supplier Exact URL (e.g., AliExpress)</label>
                <input required type="url" value={productForm.supplierLink || ''} onChange={e => setProductForm({...productForm, supplierLink: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Main Image URL</label>
                <input required type="url" value={productForm.images?.[0] || ''} onChange={e => { const newImgs = [...(productForm.images || [])]; newImgs[0] = e.target.value; setProductForm({...productForm, images: newImgs}); }} className="w-full px-4 py-2 border rounded-lg mb-2" placeholder="Image 1 (Required)" />
                <label className="block text-sm font-bold text-gray-700 mb-1 mt-4">Additional Image URLs (Optional)</label>
                {[1, 2, 3, 4].map(idx => (
                  <input key={idx} type="url" value={productForm.images?.[idx] || ''} onChange={e => { const newImgs = [...(productForm.images || [])]; newImgs[idx] = e.target.value; setProductForm({...productForm, images: newImgs}); }} className="w-full px-4 py-2 border rounded-lg mb-2" placeholder={`Image ${idx + 1}`} />
                ))}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Video URL (Optional)</label>
                <input type="url" value={productForm.video || ''} onChange={e => setProductForm({...productForm, video: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://youtube.com/..." />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t">
                <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-4 py-2 border rounded-lg font-bold">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-green-dark text-white rounded-lg font-bold">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
