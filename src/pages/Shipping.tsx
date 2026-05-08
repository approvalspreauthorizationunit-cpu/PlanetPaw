import React from 'react';

export default function Shipping() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto animate-in fade-in">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8">Shipping & Returns</h1>
      
      <div className="prose prose-lg text-gray-700 space-y-12">
        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">📦 Eco Packaging Note</h2>
          <p>
            Every single order ships in 100% plastic-free, biodegradable, and home-compostable packaging. 
            From the mailer bags to the tape and shipping labels, we ensure that your purchase leaves no
            toxic trace behind.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">⏱️ Processing Time</h2>
          <p>
            Orders are processed and packed within <strong>1–2 business days</strong> of being placed. 
            Once your order ships, you will receive a tracking link via email.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">🚚 Shipping Times & Rates</h2>
          <ul className="list-disc pl-5 space-y-2 mt-4">
            <li><strong>USA:</strong> 3–5 business days (Carbon Neutral)</li>
            <li><strong>Canada, UK, Australia:</strong> 7–14 business days</li>
            <li><strong>Europe:</strong> 5–10 business days</li>
          </ul>
          <p className="mt-4 font-medium text-green-dark">
            ✓ Free Shipping on all orders over $50 USD.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">↩️ Returns Policy</h2>
          <p>
            We offer <strong>30-day returns</strong> for any unused items in their original condition. 
            Because of the intimate nature of personal care items (like toothbrushes or shampoo bars), 
            we cannot accept returns on those products if opened, unless defective.
          </p>
          <p className="mt-4">
            <strong>How to Return:</strong>
          </p>
          <ol className="list-decimal pl-5 space-y-2 mt-2">
            <li>Email our team at <code>naturalshop937@gmail.com</code> with your order number.</li>
            <li>We will provide a pre-paid return shipping label.</li>
            <li>Pack the item in its original (or similar compostable) box.</li>
            <li>Drop it off at your local postal carrier.</li>
            <li>Refunds are processed within 5 days of receiving the return.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
