import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import ReactGA from 'react-ga4';
import { Navbar, Footer } from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import DynamicPage from './pages/DynamicPage';
import Chatbot from './components/Chatbot';

import { fallbackContents } from './data/defaultContent';

const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
if (gaMeasurementId) {
  ReactGA.initialize(gaMeasurementId);
}

const paypalOptions = {
  clientId: import.meta.env.VITE_SANDBOX_PAYPAL_CLIENT_ID?.trim() 
    || import.meta.env.VITE_LIVE_PAYPAL_CLIENT_ID?.trim() 
    || import.meta.env.VITE_PAYPAL_CLIENT_ID?.trim() 
    || "sb",
  currency: "USD",
  intent: "capture",
  components: "buttons",
  "enable-funding": "venmo,card",
  "disable-funding": "paylater",
  "buyer-country": "US",
  "data-sdk-integration-source": "integrationbuilder_sc",
};

function TrackingAndScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (gaMeasurementId) {
      ReactGA.send({ hitType: "pageview", page: pathname });
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <TrackingAndScroll />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={
                <PayPalScriptProvider options={paypalOptions}>
                  <Checkout />
                </PayPalScriptProvider>
              } />
              <Route path="/admin" element={<Admin />} />
              <Route path="/support" element={<DynamicPage pageId="support" title="Support" fallbackContent={fallbackContents['support']} />} />
              <Route path="/shipping" element={<DynamicPage pageId="shipping-returns" title="Shipping & Returns" fallbackContent={fallbackContents['shipping-returns']} />} />
              <Route path="/privacy-policy" element={<DynamicPage pageId="privacy-policy" title="Privacy Policy" fallbackContent={fallbackContents['privacy-policy']} />} />
              <Route path="/terms-of-service" element={<DynamicPage pageId="terms-of-service" title="Terms of Service" fallbackContent={fallbackContents['terms-of-service']} />} />
              <Route path="/faq" element={<DynamicPage pageId="faq" title="FAQ" fallbackContent={fallbackContents['faq']} />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

