
import React from 'react';
import { ArrowRight } from 'lucide-react';
import lastpic from "../assets/images/lastpic.png";

export default function BestO2Plants({ onAddToCart }) {
  return (
    <section className="py-16 md:py-24 px-4 bg-transparent">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-white text-3xl md:text-4xl font-bold mb-16">
          Our Best O2
        </h2>

        {/* Main Glass Card */}
        <div
          className="
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-[32px]
            overflow-hidden
            hover:border-[#8aa65a]
            hover:bg-white/10
            transition-all
            duration-300
            shadow-2xl
          "
        >

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-6 md:p-12 items-center">

            {/* LEFT IMAGE */}
            <div className="order-2 lg:order-1">

              <div className="relative flex items-center justify-center">

                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8aa65a]/10 to-transparent rounded-3xl blur-3xl"></div>

                {/* Image */}
                <img
                  src={lastpic}
                  alt="O2 Plant"
                  className="
                    relative
                    z-10
                    w-full
                    max-w-[500px]
                    object-contain
                    drop-shadow-2xl
                    hover:scale-105
                    transition
                    duration-500
                  "
                />

              </div>

            </div>

            {/* RIGHT CONTENT */}
            <div className="order-1 lg:order-2 space-y-6">

              <div className="space-y-5">

                <p className="text-[#8aa65a] uppercase tracking-[4px] text-sm font-semibold">
                  Premium Collection
                </p>

                <h3 className="text-white text-3xl md:text-5xl font-bold leading-tight">
                  We Have Small And Best O2 Plants Collection's
                </h3>

                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  Oxygen-producing plants, often referred to as 'O2 plants',
                  are fantastic additions that bring freshness and natural
                  beauty through the power of photosynthesis.
                </p>

                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  Many plants help purify air, reduce stress, and improve focus,
                  making them perfect for both home and workplace environments.
                </p>

              </div>

              {/* Button */}
              <button
                onClick={onAddToCart}
                className="
                  bg-[#8aa65a]
                  text-[#1f2421]
                  px-8
                  py-4
                  rounded-2xl
                  font-semibold
                  hover:bg-[#a3c85c]
                  transition-all
                  duration-300
                  flex
                  items-center
                  gap-2
                  group
                  shadow-lg
                  hover:shadow-[#8aa65a]/30
                  hover:scale-105
                "
              >

                <span>Explore</span>

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition"
                />

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}