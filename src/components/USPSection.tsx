import React from 'react';
import { Heart, Leaf, Shield, Award, Recycle } from 'lucide-react';

const USPSection = () => {
  const usps = [
    {
      icon: Heart,
      title: 'Handmade with Love',
      description: 'Each product is carefully crafted by hand with attention to every detail'
    },
    {
      icon: Leaf,
      title: '100% Vegan',
      description: 'Cruelty-free formulations with no animal-derived ingredients'
    },
    {
      icon: Shield,
      title: 'No Nasties',
      description: 'Free from harmful chemicals, parabens, sulfates and artificial fragrances'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'High-quality natural ingredients sourced from trusted suppliers'
    },
    {
      icon: Recycle,
      title: 'Eco-Friendly',
      description: 'Sustainable packaging and environmentally conscious practices'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Why Choose Fuschia?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes our skincare products special and why thousands of customers trust us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {usps.map((usp, index) => {
            const IconComponent = usp.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="mb-6 flex justify-center">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {usp.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {usp.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default USPSection;