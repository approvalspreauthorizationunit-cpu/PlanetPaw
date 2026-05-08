import React from 'react';

export default function TermsOfService() {
  return (
    <div className="pt-32 pb-24 bg-soft-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold text-green-dark mb-8 uppercase tracking-tighter">Terms of Service</h1>
        
        <div className="prose prose-lg text-gray-700 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <p className="mb-6 font-medium text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-6">By accessing and using Natural's website and services, you accept and agree to be bound by the terms and provision of this agreement. Any participation in this service will constitute acceptance of this agreement.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Products and Services</h2>
          <p className="mb-4">We reserve the right to modify or discontinue any product or service at any time without notice. We shall not be liable to you or to any third-party for any modification, price change, suspension, or discontinuance of the service.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Accuracy of Information</h2>
          <p className="mb-6">We are not responsible if information made available on this site is not accurate, complete, or current. The material on this site is provided for general information only and should not be relied upon or used as the sole basis for making decisions.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. User Comments and Feedback</h2>
          <p className="mb-6">If, at our request, you send certain specific submissions or without a request from us you send creative ideas, suggestions, proposals, plans, or other materials, you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate, and otherwise use in any medium any comments that you forward to us.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Governing Law</h2>
          <p className="mb-6">These Terms of Service and any separate agreements whereby we provide you services shall be governed by and construed in accordance with the laws of the jurisdiction in which Natural primarily operates.</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Changes to Terms of Service</h2>
          <p className="mb-6">You can review the most current version of the Terms of Service at any time at this page. We reserve the right, at our sole discretion, to update, change or replace any part of these Terms of Service by posting updates and changes to our website.</p>
        </div>
      </div>
    </div>
  );
}
