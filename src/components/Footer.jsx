import React, { useState } from 'react';
import { Mail, Send, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className=" bg-[#1f2421] border-t border-[#4b524c] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#8aa65a] to-[#5fc800] rounded-lg flex items-center justify-center">
                <span className="text-[#0a2f1f] font-bold text-sm">🌿</span>
              </div>
              <span className="text-white font-bold text-lg">FloraVision.</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              'Fresh leafy indoor plants is an ideal concept to bring nature closer to our lives.'
            </p>
            <div className="text-gray-500 text-xs">
              <p>📍 India 🌍</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#8aa65a] transition text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#8aa65a] transition text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#8aa65a] transition text-sm">
                  Plants
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#8aa65a] transition text-sm">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* For Every Update */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-white font-semibold text-sm">For Every Update.</h4>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-[#1a3a2e] border border-[#4b524c] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#8aa65a] transition text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#8aa65a] text-[#0a2f1f] px-6 py-2 rounded-lg font-semibold hover:bg-[#6fef00] transition flex items-center gap-2"
                >
                  <Send size={16} />
                  <span className="hidden sm:inline">Subscribe</span>
                </button>
              </div>
              {subscribed && (
                <p className="text-[#8aa65a] text-xs">✓ Thanks for subscribing!</p>
              )}
            </form>

            {/* Social Links */}
            <div className="flex gap-3 pt-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a2e] border border-[#4b524c] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#8aa65a] hover:text-[#0a2f1f] hover:border-[#8aa65a] transition"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a2e] border border-[#4b524c] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#8aa65a] hover:text-[#0a2f1f] hover:border-[#8aa65a] transition"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a2e] border border-[#4b524c] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#8aa65a] hover:text-[#0a2f1f] hover:border-[#8aa65a] transition"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a2e] border border-[#4b524c] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#8aa65a] hover:text-[#0a2f1f] hover:border-[#8aa65a] transition"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#4b524c] pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs text-center sm:text-left">
              FloraVision © all rights reserved
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-[#8aa65a] transition text-xs">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-[#8aa65a] transition text-xs">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-[#8aa65a] transition text-xs">
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}