import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import aglaonema from "../assets/images/aglaonema.png";
import alovera from "../assets/images/alovera.png";
import argent from "../assets/images/argent.png";
import cactus from "../assets/images/cactus.png";
import lilies from "../assets/images/lilies.png";
import cheese from "../assets/images/cheese.png";

const topSellingPlants = [
  {
    id: 1,
    name: 'Aglaonema plant',
    description: 'Brings life and joy to your indoor spaces with minimal maintenance.',
    price: 300,
    image: aglaonema,
    category: 'Indoor'
  },
  {
    id: 2,
    name: 'Plantain Lilies',
    description: 'Perfect for both sunny and shaded areas with beautiful foliage.',
    price: 380,
    image: lilies,
    category: 'Outdoor'
  },
  {
    id: 3,
    name: 'Cactus',
    description: 'A desert beauty that thrives with minimal water and attention.',
    price: 259,
    image: cactus,
  },
  {
    id: 4,
    name: 'Swiss Cheese Plant',
    description: 'A statement piece with unique hole-filled leaves and elegant vines.',
    price: 400,
    image: cheese,
    category: 'Indoor'
  },
  {
    id: 5,
    name: 'Sanseviteria plant',
    description: 'Air-purifying plant that brings elegance to any corner of your home.',
    price: 450,
    image: alovera,
    category: 'Indoor'
  },
  {
    id: 6,
    name: 'Argent plant',
    description: 'Stunning silvery foliage that adds a touch of sophistication to spaces.',
    price: 350,
    image: argent,
    category: 'Outdoor'
  }
];

export default function TopSellingPlants({ onAddToCart }) {

  const [hoveredCard, setHoveredCard] = useState(null);
  return (
    <section className="py-16 md:py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-white text-3xl md:text-4xl font-bold mb-16">
          Our Top Selling Plants
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topSellingPlants.map(plant => (
            <div
              key={plant.id}
              onMouseEnter={() => setHoveredCard(plant.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:border-[#8aa65a] transition-all duration-300 group cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden flex items-center justify-center bg-transparent">
                {/* Hover overlay */}
                {hoveredCard === plant.id && (
                  <div className="absolute inset-0 bg-black/30 z-20 flex items-center justify-center">
                    <button
                      onClick={onAddToCart}
                      className="bg-[#8aa65a] text-[#1f2421] px-6 py-2 rounded-xl font-semibold flex items-center gap-2 hover:bg-[#a3c85c] transition transform shadow-lg"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                )}
                <img src={plant.image} alt={plant.name} className="w-full h-full object-contain p-6 drop-shadow-2xl group-hover:scale-110 transition duration-500"/>
              </div>

              {/* Content Container */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-3 mb-5">
                  <p className="text-[#8aa65a] text-xs uppercase tracking-[3px] font-semibold">
                    {plant.category || "Indoor Plant"}
                  </p>
                  <h3 className="text-white text-lg font-bold group-hover:text-[#8aa65a] transition">
                    {plant.name}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {plant.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-[#8aa65a] text-xl font-bold tracking-wide">
                    Rs. {plant.price}/-
                  </p>
                   <button
                      onClick={onAddToCart}
                      className="w-full bg-transparent border border-[#8aa65a] text-[#8aa65a] py-3 rounded-xl font-semibold hover:bg-[#8aa65a] hover:text-[#1f2421] transition duration-300 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} />
                      Add To Cart
                    </button>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}