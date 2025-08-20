"use client";

import { useEffect, useState } from "react";

interface Quote {
  id: string;
  text: string;
  author: string;
  category?: string;
}

export default function Page() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`${API_URL}/api/quotes`);
        console.log("API Response:", response);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Quotes data:", result);

        if (result.success && result.data) {
          setQuotes(result.data);
        } else {
          setQuotes([]);
        }
      } catch (err) {
        console.error("Error fetching quotes:", err);
        setError(err instanceof Error ? err.message : 'Failed to fetch quotes');
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, [API_URL]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading motivation quotes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Connection Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            Make sure the backend server is running on {API_URL}
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            💪 Motivation Quotes
          </h1>
          <p className="text-gray-600">
            Discover inspiring quotes to fuel your day
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Connected to: {API_URL}
          </div>
        </header>

        {quotes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <p className="text-gray-600">No quotes available at the moment.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((quote) => (
              <div 
                key={quote.id} 
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <blockquote className="text-gray-700 text-lg mb-4 italic">
                  "{quote.text}"
                </blockquote>
                <footer className="text-right">
                  <cite className="text-indigo-600 font-semibold">
                    — {quote.author}
                  </cite>
                  {quote.category && (
                    <div className="mt-2">
                      <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                        {quote.category}
                      </span>
                    </div>
                  )}
                </footer>
              </div>
            ))}
          </div>
        )}

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Total quotes: {quotes.length}</p>
        </footer>
      </div>
    </div>
  );
}
