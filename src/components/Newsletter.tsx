import React, { useState } from 'react';
import { Mail, Gift } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-pink-500 to-purple-600">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-8">
            <Gift size={48} className="mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Join Our Beauty Community
            </h2>
            <p className="text-xl opacity-90 mb-2">
              Get 15% off your first order + exclusive skincare tips
            </p>
            <p className="text-lg opacity-80">
              Subscribe to our newsletter for the latest updates, skincare tips, and special offers
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-4 rounded-full text-gray-800 border-none focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                Get 15% Off
              </button>
            </div>
          </form>

          {isSubmitted && (
            <div className="mt-6 p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
              <p className="text-lg font-semibold">
                🎉 Thank you for subscribing! Check your email for your discount code.
              </p>
            </div>
          )}

          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 text-sm opacity-80">
            <div className="flex items-center space-x-2">
              <span>✨</span>
              <span>Exclusive offers</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>💡</span>
              <span>Skincare tips</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🚫</span>
              <span>No spam, unsubscribe anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;