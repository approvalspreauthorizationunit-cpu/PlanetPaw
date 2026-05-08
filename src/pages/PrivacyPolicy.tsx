import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-24 bg-soft-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold text-green-dark mb-8 uppercase tracking-tighter">Privacy Policy</h1>
        
        <div className="prose prose-lg text-gray-700 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <p className="mb-6 font-medium text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Introduction</h2>
          <p className="mb-6">At Natural, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>
          <p className="mb-4">We collect information that you provide directly to us when you:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Create an account</li>
            <li>Make a purchase</li>
            <li>Sign up for our newsletter</li>
            <li>Contact our customer support</li>
          </ul>
          <p className="mb-6">This information may include your name, email address, shipping address, billing address, phone number, and payment information.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. How We Use Your Information</h2>
          <p className="mb-4">We use the information we collect to:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders, products, and promotions</li>
            <li>Improve our website and customer service</li>
            <li>Detect and prevent fraud</li>
          </ul>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Sharing Your Information</h2>
          <p className="mb-6">We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except to trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Security</h2>
          <p className="mb-6">We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Contact Us</h2>
          <p className="mb-6">If you have any questions about this Privacy Policy, please contact us at naturalshop937@gmail.com.</p>
        </div>
      </div>
    </div>
  );
}
