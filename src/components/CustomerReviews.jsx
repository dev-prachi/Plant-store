
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Shelly Russel',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTANH8-R3R74SaxS7BLFPnnar8LzX02fW2NvQ&s',
    rating: 5,
    text: 'Just got the plants! All are well, all are impressive and look exactly as pictured. I am a very happy customer! 💚'
  },
  {
    id: 2,
    name: 'Lola Rolfson',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX21fTZR9E_dbuK_bOqhpi1gONJpB71YAEmQ&s',
    rating: 5,
    text: 'Went the extra mile to fulfill my unusual order. The plants arrived in perfect condition and exceeded expectations. Highly recommended!'
  },
  {
    id: 3,
    name: 'Carol Huels',
    avatar: 'https://images.unsplash.com/photo-1608734265656-f035d3e7bcbf?w=900&auto=format&fit=crop&q=60',
    rating: 5,
    text: 'It\'s like bringing a little piece of nature indoors. These plants have transformed my space beautifully with minimal effort. 🌿'
  }
];

export default function CustomerReviews() {
  return (
    <section className="py-16 md:py-24 px-4 bg-transparent">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-white text-3xl md:text-4xl font-bold mb-16">
          Customer Review
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map(testimonial => (

            <div
              key={testimonial.id}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-7
                hover:border-[#8aa65a]
                hover:bg-white/10
                transition-all
                duration-300
                flex
                flex-col
                shadow-xl
              "
            >

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-[#8aa65a] text-[#8aa65a]"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-200 text-sm leading-relaxed mb-8 flex-1">
                "{testimonial.text}"
              </p>

              {/* User */}
              <div className="flex items-center gap-4 pt-5 border-t border-white/10">

                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="
                    w-14
                    h-14
                    rounded-full
                    border-2
                    border-[#8aa65a]
                    object-cover
                  "
                />

                <div>
                  <p className="text-white font-semibold text-sm">
                    {testimonial.name}
                  </p>

                  <p className="text-[#8aa65a] text-xs tracking-wide">
                    Verified Customer
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
