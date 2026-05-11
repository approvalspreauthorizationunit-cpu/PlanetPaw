import { collection, doc, addDoc, getDocs, getDoc, updateDoc, setDoc, query, where, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export interface DropProduct {
  id?: string;
  name: string;
  category: string;
  description: string;
  myPrice: number;
  supplierPrice: number;
  shippingCost?: number;
  profit: number;
  supplierLink: string;
  supplierName: string;
  images: string[];
  video?: string;
  badge: string | null;
  rating: number;
  reviews: number;
  sustainability: string;
  isActive: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export interface DropOrder {
  id?: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    address1: string;
    address2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    fullName: string;
  };
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    myPrice: number;
    supplierPrice: number;
    supplierLink: string;
    itemProfit: number;
  }>;
  subtotal: number;
  shippingCost: number;
  total: number;
  totalSupplierCost: number;
  totalProfit: number;
  payment: {
    method: string;
    transactionId: string;
    status: string;
    paidAt?: any;
  };
  status: 'pending' | 'ordered' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  supplierOrderId?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  webhookSent: boolean;
  webhookSentAt?: any;
  createdAt?: any;
  orderedAt?: any;
  shippedAt?: any;
  deliveredAt?: any;
}

export async function fetchActiveProducts() {
  const productsRef = collection(db, 'products');
  const q = query(productsRef, where('isActive', '==', true));
  try {
    const snapshot = await getDocs(q);
    const products = snapshot.docs.map(doc => {
      const data = doc.data() as DropProduct;
      return {
        ...data,
        id: doc.id,
      };
    });
    
    // Sort by createdAt descending in memory to avoid composite index requirement
    products.sort((a, b) => {
      const timeA = a.createdAt?.toMillis?.() || a.createdAt || 0;
      const timeB = b.createdAt?.toMillis?.() || b.createdAt || 0;
      return timeB - timeA;
    });
    
    return products;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'products');
    return [];
  }
}

// Convert format
export function toFrontendProduct(dropProduct: DropProduct) {
  return {
    id: dropProduct.id,
    name: dropProduct.name,
    category: dropProduct.category,
    price: dropProduct.myPrice,
    originalPrice: null, // can be added to dropProduct schema later
    image: dropProduct.images?.[0] || 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&q=80',
    images: dropProduct.images || [],
    video: dropProduct.video,
    badge: dropProduct.badge || null,
    description: dropProduct.description || '',
    sustainability: dropProduct.sustainability || '',
    rating: dropProduct.rating || 5,
    reviews: dropProduct.reviews || 0
  };
}

export async function fetchAllProducts() {
  const productsRef = collection(db, 'products');
  try {
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as DropProduct));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'products');
    return [];
  }
}

export async function fetchSettings() {
  try {
    const settingsDoc = await getDoc(doc(db, 'settings', 'config'));
    if (settingsDoc.exists()) {
      return settingsDoc.data();
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'settings');
  }
  return null;
}

export async function createDropOrder(cartItems: any[], customerData: any, paymentData: any) {
  try {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const itemsWithSupplierData = await Promise.all(
      cartItems.map(async (item) => {
        const productDoc = await getDoc(doc(db, 'products', item.id.toString()));
        const productData = productDoc.exists() ? (productDoc.data() as DropProduct) : null;
        
        const supplierPrice = productData ? productData.supplierPrice : (item.price * 0.2);
        const supplierLink = productData ? productData.supplierLink : '#';
        
        return {
          productId: item.id.toString(),
          productName: item.name,
          quantity: item.quantity,
          myPrice: item.price,
          supplierPrice: supplierPrice,
          supplierLink: supplierLink,
          itemProfit: (item.price - supplierPrice) * item.quantity
        };
      })
    );

    const totalSupplierCost = itemsWithSupplierData.reduce((sum, i) => sum + i.supplierPrice * i.quantity, 0);
    const orderNumber = `PP-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;

    const settings = await fetchSettings();
    const threshold = settings?.freeShippingThreshold || 50;
    const shippingCost = subtotal >= threshold ? 0 : 5.99;
    const total = subtotal >= threshold ? subtotal : subtotal + 5.99;
    const totalProfit = total - totalSupplierCost - shippingCost;

    const orderData: DropOrder = {
      orderNumber,
      customer: {
        name: customerData.name || customerData.fullName || '',
        email: customerData.email,
        phone: customerData.phone || ''
      },
      shippingAddress: {
        fullName: customerData.name || customerData.fullName || '',
        address1: customerData.address1,
        address2: customerData.address2,
        city: customerData.city,
        state: customerData.state,
        zipCode: customerData.zipCode,
        country: customerData.country
      },
      items: itemsWithSupplierData,
      subtotal: parseFloat(subtotal.toFixed(2)),
      shippingCost: parseFloat(shippingCost.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      totalSupplierCost: parseFloat(totalSupplierCost.toFixed(2)),
      totalProfit: parseFloat(totalProfit.toFixed(2)),
      payment: paymentData,
      status: 'pending',
      webhookSent: false,
      createdAt: serverTimestamp()
    };

    const orderRef = await addDoc(collection(db, 'orders'), orderData);
    
    if (settings?.makeWebhookUrl) {
      await sendToMakeWebhook({ ...orderData, id: orderRef.id }, settings.makeWebhookUrl);
    }

    return orderNumber;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'orders');
    throw err;
  }
}

async function sendToMakeWebhook(order: DropOrder, webhookUrl: string) {
  if (!webhookUrl) return;
  
  try {
    const payload = {
      orderNumber: order.orderNumber,
      orderDate: new Date().toLocaleDateString('en-US'),
      orderTime: new Date().toLocaleTimeString('en-US'),
      customerName: order.customer.name,
      customerEmail: order.customer.email,
      customerPhone: order.customer.phone,
      shippingAddress: `${order.shippingAddress.address1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`,
      itemsSummary: order.items.map(i => `${i.productName} x${i.quantity} ($${i.myPrice})`).join('\n'),
      totalPaid: `$${order.total}`,
      supplierCost: `$${order.totalSupplierCost}`,
      yourProfit: `$${order.totalProfit}`,
      supplierLinks: order.items.map(i => i.supplierLink).join('\n'),
      adminLink: `https://${window.location.host}/admin#order-${order.id}`
    };
    
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    // update firebase
    if (order.id) {
      await updateDoc(doc(db, 'orders', order.id), {
        webhookSent: true,
        webhookSentAt: serverTimestamp()
      });
    }
  } catch (error) {
    console.error('Make.com webhook failed:', error);
  }
}
