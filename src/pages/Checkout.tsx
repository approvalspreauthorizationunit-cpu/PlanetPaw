import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { createDropOrder } from '../lib/DropShippingService';
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { CheckCircle, ShieldCheck, Truck, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { countries } from '../utils/countries';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [{ isResolved, isRejected }] = usePayPalScriptReducer();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    countryCode: 'US'
  });

  const subtotal = parseFloat(cartTotal);
  const shippingCost = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'country') {
      const selectedCountry = countries.find(c => c.name === value);
      setFormData(prev => ({ 
        ...prev, 
        country: value, 
        countryCode: selectedCountry?.code || 'US' 
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const isFormValid = useMemo(() => {
    return (
      formData.fullName.trim().length > 2 &&
      formData.email.includes('@') &&
      formData.email.includes('.') &&
      formData.phone.trim().length > 5 &&
      formData.address1.trim().length > 5 &&
      formData.city.trim().length > 2 &&
      formData.state.trim().length > 1 &&
      formData.zipCode.trim().length > 3 &&
      formData.country.trim() !== ""
    );
  }, [formData]);

  const createOrder = (data: any, actions: any) => {
    // Standardizing the payload for best compatibility
    return actions.order.create({
      intent: "capture",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: total.toFixed(2),
          }
        },
      ],
      application_context: {
        shipping_preference: "NO_SHIPPING",
        user_action: "PAY_NOW",
      }
    });
  };

  const onApprove = async (data: any, actions: any) => {
    setIsProcessing(true);
    setPaymentError(null);
    try {
      // Execute the capture
      const details = await actions.order.capture();
      
      console.log("Capture successful:", details);

      const paymentData = {
        method: "PayPal",
        transactionId: details.id,
        payerEmail: details.payer.email_address,
        payerName: `${details.payer.name.given_name} ${details.payer.name.surname}`,
        status: details.status,
        paidAt: new Date().toISOString(),
        amount: details.purchase_units[0].amount.value,
        currency: details.purchase_units[0].amount.currency_code,
      };
      
      const orderNo = await createDropOrder(
        cart,
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address1: formData.address1,
          address2: formData.address2,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentData
      );
      
      clearCart();
      setConfirmedOrderNumber(orderNo);
      setOrderConfirmed(true);
    } catch (error: any) {
      console.error("Critical Payment processing error:", error);
      
      let message = "Your payment was received but we encountered an error while processing your order. Please contact our support with your order details.";
      
      // Sandbox Specific 403 / 422 Errors
      if (error?.message?.includes("403") || error?.message?.includes("access token") || error?.name === "Error") {
        message = "PayPal Security Conflict (403). \n\nIMPORTANT: Logout from ALL PayPal accounts (Business & Personal) in this browser, clear cookies, and log back in ONLY inside the payment popup using the Personal account you provided. PayPal is detecting your Business session and blocking the checkout.";
      }
      
      setPaymentError(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const onError = (err: any) => {
    console.error("PayPal Error:", err);
    setPaymentError("Something went wrong with the payment. Please try again or use a different method.");
  };

  const onCancel = () => {
    setPaymentError("Transaction was cancelled. No charges were made.");
  };

  if (orderConfirmed) {
    return (
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-xl text-gray-600 mb-10">Thank you for your order, {formData.fullName.split(' ')[0]}! 🌿</p>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-green-600" /> Order Info
              </h3>
              <p className="text-gray-700 flex justify-between">
                <span>Order Number:</span>
                <span className="font-bold text-green-dark">#{confirmedOrderNumber}</span>
              </p>
              <p className="text-gray-700 flex justify-between">
                <span>Confirmation sent to:</span>
                <span className="font-semibold text-gray-900">{formData.email}</span>
              </p>
              <p className="text-gray-700 flex justify-between">
                <span>Shipping Priority:</span>
                <span className="font-semibold text-gray-900">International Standard</span>
              </p>
              <p className="text-gray-700 flex justify-between">
                <span>Estimated delivery:</span>
                <span className="font-semibold text-gray-900">7-14 business days (Global)</span>
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                <Truck className="w-4 h-4 text-green-600" /> Shipping To:
              </h3>
              <div className="text-gray-700">
                <p className="font-bold">{formData.fullName}</p>
                <p>{formData.address1}</p>
                {formData.address2 && <p>{formData.address2}</p>}
                <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                <p>{formData.country}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 p-6 rounded-xl border border-green-100 mb-10">
          <p className="text-green-800 font-medium">
            🌱 Thank you for choosing eco-friendly! 
            Your order helps save the planet, one product at a time.
          </p>
        </div>
        
        <button 
          onClick={() => navigate('/')}
          className="px-10 py-4 bg-green-dark text-white rounded-full font-bold text-lg hover:bg-green-700 transition-all hover:scale-105 shadow-md"
        >
          Continue Shopping →
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center min-h-[60vh] flex flex-col justify-center">
        <h1 className="text-3xl font-serif font-bold mb-6">Your cart is empty</h1>
        <button onClick={() => navigate('/shop')} className="text-green-dark underline font-medium hover:text-green-600 transition-colors">
          Go back to shop to find eco-friendly essentials
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {isProcessing && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center text-center p-4">
          <Loader2 className="w-16 h-16 text-green-dark animate-spin mb-6" />
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Processing Your Order</h2>
          <p className="text-gray-600 max-w-md">Please do not close this window or refresh the page while we finalize your purchase.</p>
        </div>
      )}

      <h1 className="text-3xl md:text-5xl font-serif font-bold mb-12 flex items-center gap-4">
        Checkout 
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <div className="space-y-8 animate-in fade-in duration-500">
            
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
              <h2 className="text-xl font-bold mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-green-dark text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input required name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input required name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" type="email" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" type="tel" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
              <h2 className="text-xl font-bold mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-green-dark text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address Line 1</label>
                  <input required name="address1" value={formData.address1} onChange={handleChange} placeholder="123 Eco Street" type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address Line 2 (Optional)</label>
                  <input name="address2" value={formData.address2} onChange={handleChange} placeholder="Apt, Suite, etc." type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                  <input required name="city" value={formData.city} onChange={handleChange} placeholder="New York" type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">State / Province / Region</label>
                  <input required name="state" value={formData.state} onChange={handleChange} placeholder="e.g. California or London" type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">ZIP / Postal Code</label>
                  <input required name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="e.g. 10001 or SW1A 1AA" type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                  <select name="country" value={formData.country} onChange={handleChange} className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-mid transition-all cursor-pointer">
                    <option value="">Select Country</option>
                    {countries.map(c => (
                      <option key={c.code} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
              <h2 className="text-xl font-bold mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-green-dark text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Secure Checkout
              </h2>
              
              {paymentError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold mb-1 text-sm">Payment Issue</p>
                    <p className="text-xs leading-relaxed">{paymentError}</p>
                    <div className="mt-3 p-3 bg-white/60 rounded-lg text-[10px] text-red-900 border border-red-200">
                      <p className="font-bold mb-1 underline uppercase">🚀 Critical Fix for Sandbox Testing:</p>
                      <ul className="list-disc ml-3 space-y-1">
                        <li><strong>DON'T use Incognito/Private mode:</strong> PayPal blocks these sessions. Please use a normal browser tab.</li>
                        <li><strong>Open in New Tab:</strong> Use the icon in the top right of this preview to open the site standalone.</li>
                        <li><strong>Sandbox Buyer:</strong> Use the personal account info you gave (sb-t5grw50875769@personal.example.com).</li>
                      </ul>
                    </div>
                    <button onClick={() => setPaymentError(null)} className="mt-3 text-[10px] font-bold uppercase tracking-wider bg-red-100 px-3 py-1 rounded-full hover:bg-red-200 transition-colors">Dismiss</button>
                  </div>
                </div>
              )}

              <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-xs">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-bold">🛠 Developer Status:</p>
                  <div className="flex gap-2">
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${isRejected ? 'bg-red-100 text-red-700' : isResolved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {isRejected ? 'Script Failed ❌' : isResolved ? 'Script Ready ✅' : 'Loading Script... ⏳'}
                    </span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${import.meta.env.VITE_PAYPAL_CLIENT_ID ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {import.meta.env.VITE_PAYPAL_CLIENT_ID ? 'Client ID Loaded ✅' : 'Client ID Missing ❌'}
                    </span>
                  </div>
                </div>
                {isRejected && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 font-bold mb-2">
                      CRITICAL: PayPal SDK could not load. This usually means the Client ID is incorrect or blocked (e.g. by an Adblocker).
                    </p>
                    <button 
                      onClick={() => {
                        setIsProcessing(true);
                        setTimeout(() => {
                          setConfirmedOrderNumber(`MOCK-${Math.floor(Math.random() * 1000000)}`);
                          setOrderConfirmed(true);
                          setIsProcessing(false);
                          clearCart();
                        }, 1500);
                      }}
                      className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-gray-900 transition-colors"
                    >
                      Bypass & Complete Order (Demo Mode)
                    </button>
                  </div>
                )}
                <p className="text-[10px] opacity-75 mt-1">If "Missing", check your Settings in AI Studio.</p>
              </div>

              {isFormValid ? (
                <div className="space-y-4">
                  <div className={`bg-gray-50 p-6 rounded-2xl border border-gray-200 ${isRejected ? 'opacity-50 pointer-events-none' : ''}`}>
                    <PayPalButtons 
                      style={{ 
                        layout: 'vertical',
                        color: 'gold',
                        shape: 'pill',
                        label: 'pay'
                      }}
                      createOrder={createOrder}
                      onApprove={onApprove}
                      onError={onError}
                      onCancel={onCancel}
                    />
                    <div className="flex items-center justify-center gap-4 mt-6 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> SSL SECURE</span>
                      <span>•</span>
                      <span>Verified by PayPal</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 bg-gray-50 rounded-2xl border border-dashed border-gray-300 text-center">
                  <p className="text-gray-500 font-medium mb-2">Please fill in all required contact and shipping details to enable secure payment options.</p>
                  <p className="text-xs text-gray-400">Your connection is encrypted and your data is protected.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 sticky top-24 shadow-sm">
            <h2 className="text-2xl font-serif font-bold mb-8 border-b border-gray-100 pb-4">Order Summary</h2>
            
            <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 scrollbar-thin">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-5 items-center">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 leading-tight mb-1">{item.name}</h4>
                    <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-100 pt-6 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Global Shipping</span>
                <span className={`${shippingCost === 0 ? 'text-green-600' : 'text-gray-900'} font-bold`}>
                  {shippingCost === 0 ? 'FREE ✅' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              {shippingCost > 0 && (
                <p className="text-[10px] text-green-600 font-bold bg-green-50 p-2 rounded-lg text-center uppercase tracking-wider">
                  Free Worldwide Shipping on Orders Over $50.00
                </p>
              )}
            </div>
            
            <div className="border-t-2 border-green-dark border-dashed pt-6 mt-6">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-lg font-bold text-gray-900">Total Price</span>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">All taxes included</p>
                </div>
                <span className="text-3xl font-serif font-bold text-green-dark">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-green-mid" /> 256-bit SSL Card Verification Secured
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ====================================================
// PAYPAL SETUP INSTRUCTIONS FOR STORE OWNER:
// ====================================================
// 
// TESTING (Sandbox):
// 1. Go to: developer.paypal.com
// 2. Log in with your PayPal Business account
// 3. Go to Apps & Credentials
// 4. Create a new app → Copy "Client ID" (Sandbox)
// 5. IMPORTANT: Go to "Sandbox Accounts" → Click "View/Edit Account" for your Business account.
// 6. Ensure the "Email Address" is marked as CONFIRMED. If not, click "Profile" and check the "Notifications" tab in the developer dashboard to find the confirmation link.
// 7. Add to .env: VITE_PAYPAL_CLIENT_ID=sandbox_client_id
// 8. Test with sandbox card: 4111 1111 1111 1111
//
// GOING LIVE:
// 1. Same page → Switch to "Live" tab
// 2. Copy Live Client ID
// 3. Update .env: VITE_PAYPAL_CLIENT_ID=live_client_id
// 4. Rebuild and redeploy
// ====================================================
