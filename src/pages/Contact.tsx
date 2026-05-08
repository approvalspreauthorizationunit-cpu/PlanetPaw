import React, { useState } from 'react';
import { Mail, MapPin, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">We'd love to hear from you 🌿</h1>
        <p className="text-lg text-gray-600">Have a question about a product, shipping, or our sustainability goals? Drop us a line.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
          {submitted ? (
            <div className="text-center py-16 animate-in scale-in">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Thanks for reaching out!</h3>
              <p className="text-gray-600">We'll reply within 24–48 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-green-dark hover:underline font-medium"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid bg-white">
                  <option>Order Inquiry</option>
                  <option>Product Question</option>
                  <option>Wholesale</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-green-dark text-white rounded-full font-bold text-lg hover:bg-green-mid transition-colors">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info & FAQs */}
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Contact Info</h3>
            <div className="space-y-4 text-gray-600">
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-dark" />
                <a href="mailto:naturalshop937@gmail.com" className="hover:text-green-dark transition-colors">naturalshop937@gmail.com</a>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-green-dark" />
                <span>Based in the USA, shipping globally.</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" /> 
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              <details className="group border border-gray-200 rounded-xl bg-white p-4 cursor-pointer [&_summary::-webkit-details-marker]:hidden">
                <summary className="font-medium text-gray-900 flex justify-between items-center">
                  Do you ship internationally?
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">Yes! We ship to the USA, Canada, UK, Australia, and most of Europe. All international shipping is carbon-offset.</p>
              </details>
              
              <details className="group border border-gray-200 rounded-xl bg-white p-4 cursor-pointer [&_summary::-webkit-details-marker]:hidden">
                <summary className="font-medium text-gray-900 flex justify-between items-center">
                  Are your materials really compostable?
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">Absolutely. If we claim an item is compostable (like our bamboo products or pet waste bags), they are certified to break down completely in industrial composting facilities, and many break down in home composts too.</p>
              </details>
              
              <details className="group border border-gray-200 rounded-xl bg-white p-4 cursor-pointer [&_summary::-webkit-details-marker]:hidden">
                <summary className="font-medium text-gray-900 flex justify-between items-center">
                  Do you offer wholesale?
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">Yes, we partner with independent zero-waste stores globally. Please select "Wholesale" in the contact form subject to receive our catalog.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
