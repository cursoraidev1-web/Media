'use client';

import { useState } from 'react';

export function NewsletterBox() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Newsletter subscription feature coming soon!');
    setEmail('');
  };

  return (
    <div className="bg-primary-600 text-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold mb-2">Stay Informed</h3>
      <p className="text-sm mb-4 opacity-90">
        Get the latest news delivered straight to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded text-gray-900"
          required
        />
        <button
          type="submit"
          className="w-full bg-white text-primary-600 font-semibold py-2 rounded hover:bg-gray-100 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
