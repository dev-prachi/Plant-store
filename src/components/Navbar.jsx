import React from 'react';
import { Menu, X, Search, ShoppingCart, User } from 'lucide-react';

export default function Navbar({ cartCount, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <nav className=" bg-[#1f2421] border-b border-[#1a4d3a] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#8aa65a] to-[#5fc800] rounded-lg flex items-center justify-center">
              <span className="text-[#0a2f1f] font-bold text-sm">🌿</span>
            </div>
            <span className="text-white font-bold text-lg hidden sm:block">FloraVision.</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-white hover:text-[#8aa65a] transition text-sm font-medium">
              Home
            </a>
            <div className="relative group">
              <button className="text-white hover:text-[#8aa65a] transition text-sm font-medium flex items-center gap-1">
                Plants Type
                <span className="text-xs">▾</span>
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-[#1a3a2e] rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none group-hover:pointer-events-auto">
                <a href="#indoor" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] text-sm">
                  Indoor Plants
                </a>
                <a href="#outdoor" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] text-sm border-t border-[#2a5a4a]">
                  Outdoor Plants
                </a>
                <a href="#succulents" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] text-sm border-t border-[#2a5a4a]">
                  Succulents
                </a>
              </div>
            </div>
            <a href="#more" className="text-white hover:text-[#8aa65a] transition text-sm font-medium">
              More
            </a>
            <a href="#contact" className="text-white hover:text-[#8aa65a] transition text-sm font-medium">
              Contact
            </a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <button className="text-white hover:text-[#8aa65a] transition p-2 hover: bg-[#2d332f]rounded-lg">
              <Search size={20} />
            </button>
            <button className="relative text-white hover:text-[#8aa65a] transition p-2 hover:bg-bg-[#2d332f] rounded-lg">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#8aa65a] text-[#0a2f1f] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="text-white hover:text-[#8aa65a] transition p-2 hover:bg-bg-[#2d332f] rounded-lg hidden sm:block">
              <User size={20} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-[#8aa65a] transition p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1a3a2e] border-t border-[#2a5a4a] py-4 space-y-3">
            <a href="#home" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] rounded transition">
              Home
            </a>
            <a href="#plants" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] rounded transition">
              Plants Type
            </a>
            <a href="#more" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] rounded transition">
              More
            </a>
            <a href="#contact" className="block px-4 py-2 text-white hover:bg-[#2a5a4a] rounded transition">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}