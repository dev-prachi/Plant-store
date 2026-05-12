import React, { useState } from 'react';
import { Heart, Lock } from 'lucide-react';
import trendy from '../assets/images/trendy.png';
import trendyImg from '../assets/images/trendyImg.png';
const trendingPlants = [
  {
    id: 1,
    name: 'Pothos',
    description: 'Essentially adds a beautiful desk decoration plant to my workspace, and it brings such a difference.',
    price: 599,
    image: trendy,
    position: 'left'
  },
  {
    id: 2,
    name: 'Succulent Mix',
    description: 'The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.',
    price: 399,
    image: trendyImg,
    position: 'right'
  }
];

export default function TrendingPlants({ onAddToCart }) {
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (id) => {
    setWishlist(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="w-full py-14 md:py-20 px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-center text-white text-3xl md:text-4xl font-bold  mb-12 md:mb-16">
          {/* For Your Desks Decorations */}
          Our Trending Plants
        </h2>

        <div className="space-y-8">
          {trendingPlants.map((plant,index) => (
   
            <div
              key={plant.id}
              className="group w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[30px] overflow-hidden">
              <div
                className={`grid grid-cols-1 md:grid-cols-2 items-center w-full min-h-[500px] w-full min-h-[500px] ${
                  index % 2 === 1 ? 'md:grid-flow-dense' : ''
                }`}
              >

                {/* IMAGE SIDE */}
                <div
                  className={`flex items-center justify-center ${
                    index % 2 === 1 ? 'md:order-2' : 'md:order-1'
                  } min-h-[600px]`}
                >

                  <div className="relative w-full h-full flex items-center justify-center p-8 md:p-12">

                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#8aa65a]/10 to-transparent"></div>

                    {/* Plant Image */}
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="relative z-10 w-full max-w-[500px] object-contain drop-shadow-2xl group-hover:scale-110 transition duration-500"
                    />

                  </div>

                </div>

                {/* CONTENT SIDE */}
                <div
                  className={`${
                    index % 2 === 1 ? 'md:order-1' : 'md:order-2'
                  } flex flex-col justify-center p-6 md:p-10`}
                >

                  <div className="space-y-6">

                    <p className="text-[#8aa65a] uppercase tracking-[4px] text-sm font-semibold">
                      Trending Plant
                    </p>

                    <h3 className="text-white text-3xl md:text-5xl font-bold leading-tight">
                      {plant.name}
                    </h3>

                    <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-lg">
                      {plant.description}
                    </p>

                    <p className="text-[#8aa65a] text-3xl md:text-4xl font-bold">
                      Rs. {plant.price}/-
                    </p>

                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-10">

                    <button
                      onClick={onAddToCart}
                      className="bg-[#8aa65a] text-[#1f2421] px-8 py-4 rounded-2xl font-semibold hover:bg-[#a3c85c] transition duration-300 shadow-lg"
                    >
                      Explore Now
                    </button>

                    <button className="px-5 py-4 rounded-2xl border border-white/20 text-white hover:border-[#8aa65a] hover:text-[#8aa65a] transition flex items-center justify-center">
                      <Lock size={20} />
                    </button>

                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}