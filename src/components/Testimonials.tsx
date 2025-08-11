import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: "I've been using Fuschia products for 6 months now, and my skin has never looked better! The neem face wash cleared my acne completely, and the rose moisturizer gives me that perfect glow.",
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
      product: 'Neem & Tulsi Face Wash'
    },
    {
      name: 'Anita Gupta',
      location: 'Delhi',
      rating: 5,
      text: "As someone with sensitive skin, finding the right products was always a challenge. Fuschia's natural ingredients work perfectly for me. The turmeric serum is my holy grail!",
      image: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg',
      product: 'Turmeric Glow Serum'
    },
    {
      name: 'Kavya Reddy',
      location: 'Bangalore',
      rating: 5,
      text: "The quality and freshness of these handmade products is outstanding. I love that they're vegan and eco-friendly. My skin feels pampered and healthy every day.",
      image: 'https://images.pexels.com/photos/3965551/pexels-photo-3965551.jpeg',
      product: 'Rose & Sandalwood Moisturizer'
    },
    {
      name: 'Meera Joshi',
      location: 'Pune',
      rating: 5,
      text: "Fuschia has transformed my skincare routine completely. The products are gentle yet effective, and I love supporting a brand that cares about the environment as much as I do.",
      image: 'https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg',
      product: 'Charcoal Detox Mask'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of happy customers who have transformed their skin with our natural products
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-32 h-32 rounded-full object-cover shadow-lg"
                />
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                <blockquote className="text-xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                <div className="text-center md:text-left">
                  <h4 className="text-lg font-bold text-gray-800">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600">
                    {testimonials[currentTestimonial].location}
                  </p>
                  <p className="text-sm text-pink-600 font-medium mt-2">
                    Verified purchase: {testimonials[currentTestimonial].product}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-pink-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;