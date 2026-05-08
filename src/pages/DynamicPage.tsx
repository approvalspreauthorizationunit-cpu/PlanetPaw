import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface DynamicPageProps {
  pageId: string;
  title: string;
  fallbackContent?: string;
}

export default function DynamicPage({ pageId, title, fallbackContent }: DynamicPageProps) {
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, 'content', pageId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().text) {
          setContent(docSnap.data().text);
        } else {
          setContent(fallbackContent || 'Content not found.');
        }
      } catch (error) {
        console.error("Error fetching content:", error);
        setContent(fallbackContent || 'Content not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [pageId, fallbackContent]);

  return (
    <div className="pt-32 pb-24 bg-soft-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold text-green-dark mb-8 uppercase tracking-tighter text-center">
          {title}
        </h1>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-dark"></div>
            </div>
          ) : (
            <div className={`prose prose-lg prose-green max-w-none text-gray-700
              prose-headings:font-serif prose-headings:text-green-dark 
              prose-h3:mt-8 prose-h3:mb-4 prose-h3:border-b prose-h3:pb-2 prose-h3:border-gray-100
              prose-a:text-green-mid hover:prose-a:text-green-dark
              prose-strong:text-gray-900
              ${pageId === 'faq' ? 'prose-h3:text-xl prose-h3:bg-white prose-h3:px-4 prose-h3:pt-4 prose-h3:rounded-t-lg prose-h3:border-x prose-h3:border-t prose-p:bg-white prose-p:px-4 prose-p:pb-6 prose-p:rounded-b-lg prose-p:border-x prose-p:border-b prose-p:-mt-4 prose-h3:shadow-sm prose-p:shadow-sm prose-p:mb-6' : ''}
            `}>
              <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
