import React from 'react';
import { PlayCircle, Star } from 'lucide-react';
import TrendingPlants from './TrendingPlants';
import heroImg from "../assets/images/heroImg.png";
export default function Hero({ onAddToCart }) {
  return (
    <section
  className="relative min-h-screen bg-cover bg-center bg-no-repeat py-12 md:py-20 px-4"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=1600&auto=format&fit=crop&q=80')",
  }}
>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Earth's Exhale
            </h1>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              'Earth Exhale' symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.
            </p>
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onAddToCart}
                className="bg-[#8aa65a] text-[#0a2f1f] px-8 py-3 rounded-lg font-semibold hover:bg-[#6fef00] transition shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Buy Now
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#0a2f1f] transition flex items-center justify-center gap-2">
                <PlayCircle size={18} />
                <span>Live Demo</span>
              </button>
            </div>
            {/* Review Card */}
            <div className="bg-[#2d332f] border  border-[#4b524c] rounded-2xl p-4 w-full sm:w-80">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/48?img=5"
                  alt="Ronnie Hamill"
                  className="w-12 h-12 rounded-full border-2 border-[#8aa65a]"
                />
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">Ronnie Hamill</p>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-[#8aa65a] text-[#8aa65a]" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-xs mt-3">
                I can't express how thrilled I am with my new natural plants! They bring such a fresh vibe to my space.
              </p>
            </div>
          </div>

          {/* Right - Featured Plant */}
          <div className="space-y-6">
            <div className="relative">
              {/* Background decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#7eff00]/10 to-transparent rounded-3xl blur-3xl"></div>

              {/* Product card */}
             <div className="relative bg-white/5 border border-white/10 rounded-3xl p-5 max-w-sm mx-auto backdrop-blur-xl shadow-2xl">
          {/* Plant Image */}
          <div className="h-64 flex items-center justify-center mb-5 overflow-hidden ">

            <img
              src={heroImg}
              alt="Aglaonema Plant"
              className="w-full h-full object-contain mix-blend-screen drop-shadow-2xl hover:scale-105 transition duration-300 mix-blend-multiply"
            />

          </div>
          <p className="text-[#8aa65a] text-xs uppercase tracking-widest font-semibold mb-2">
            Indoor Plant
          </p>

          <h3 className="text-white text-2xl font-bold mb-4">
            Aglaonema Plant
          </h3>
          <button
            onClick={onAddToCart}
            className="w-full bg-[#8aa65a] text-[#0a2f1f] px-5 py-3 rounded-xl font-semibold hover:bg-white transition duration-300 shadow-lg"
          >
            Buy Now
          </button>

        <div className="flex justify-center gap-2 mt-5">

            <div className="w-2 h-2 bg-[#8aa65a] rounded-full"></div>

            <div className="w-2 h-2 bg-white/30 rounded-full"></div>

            <div className="w-2 h-2 bg-white/30 rounded-full"></div>

          </div>
       </div>
            </div>
          </div>
          <TrendingPlants/>
          </div>
        </div>

        
          
          <div className="hidden lg:block"></div>
        
    </section>
  );
}