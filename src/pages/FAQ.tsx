import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "What makes your products sustainable?",
    answer: "Our products are made from 100% organic, sustainably sourced materials. We use eco-friendly production processes that minimize water usage and carbon emissions, and all our packaging is biodegradable or recyclable."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping typically takes 3-5 business days within the continental US. International shipping can take 7-14 business days. You will receive a tracking number once your order ships."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary depending on the destination and will be calculated at checkout."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for unused items in their original packaging. Please note that return shipping costs are the responsibility of the customer unless the item arrived damaged or defective."
  },
  {
    question: "Are your products vegan?",
    answer: "Yes, all our products are 100% vegan and cruelty-free. We do not use any animal-derived ingredients and never test on animals."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive an email confirmation with a tracking link. You can also log into your account on our website to view your order status."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-32 pb-24 bg-soft-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold text-green-dark mb-8 uppercase tracking-tighter text-center">Frequently Asked Questions</h1>
        <p className="text-center text-gray-600 mb-12">Find answers to common questions about our products, shipping, and more.</p>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-bold text-lg text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-green-dark shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">If you couldn't find the answer you were looking for, please reach out to our customer support team.</p>
          <a href="/contact" className="inline-block bg-green-dark text-white px-8 py-3 rounded-full font-medium hover:bg-green-mid transition-colors duration-300">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
