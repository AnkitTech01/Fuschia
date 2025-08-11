import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const WhyFuschia = () => {
  const benefits = [
    'Handcrafted in small batches for freshness',
    'Natural ingredients sourced ethically',
    'Dermatologically tested and approved',
    'Suitable for all skin types',
    'Zero waste packaging commitment',
    'Expert skincare consultation available'
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg"
              alt="Natural skincare process"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Our Story & Promise
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At MyFuschia, we believe that skincare should be a ritual of self-love. Founded with a passion for natural beauty, we create handcrafted, vegan skincare products that honor both your skin and our planet.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Every product is meticulously crafted in small batches using time-honored techniques and the finest natural ingredients. We're committed to transparency, sustainability, and your skin's health.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle size={24} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="group bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2">
              <span>Learn More About Us</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyFuschia;