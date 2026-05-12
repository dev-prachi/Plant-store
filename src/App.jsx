import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TopSellingPlants from './components/TopSellingPlants';
import CustomerReviews from './components/CustomerReviews';
import BestO2Plants from './components/BestO2Plants';
import Footer from './components/Footer';
export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-[#1b1f1c] via-[#232823] to-[#111311]">
      <Navbar 
        cartCount={cartCount} 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <Hero onAddToCart={handleAddToCart} />
      <TopSellingPlants onAddToCart={handleAddToCart} />
      <CustomerReviews />
      <BestO2Plants onAddToCart={handleAddToCart} />
      <Footer />
    </div>
  );
}