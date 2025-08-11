import React, { useState } from 'react';
import { Star, Eye, ShoppingCart } from 'lucide-react';

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Neem & Tulsi Face Wash',
      price: '₹299',
      originalPrice: '₹399',
      rating: 4.8,
      reviews: 124,
      image: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg',
      benefit: 'Purifies & Deep Cleanses',
      discount: '25% OFF'
    },
    {
      id: 2,
      name: 'Rose & Sandalwood Moisturizer',
      price: '₹449',
      originalPrice: '₹599',
      rating: 4.9,
      reviews: 89,
      image: 'https://images.pexels.com/photos/4465541/pexels-photo-4465541.jpeg',
      benefit: 'Hydrates & Nourishes',
      discount: '25% OFF'
    },
    {
      id: 3,
      name: 'Turmeric Glow Serum',
      price: '₹599',
      originalPrice: '₹799',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.pexels.com/photos/4465659/pexels-photo-4465659.jpeg',
      benefit: 'Brightens & Evens Tone',
      discount: '25% OFF'
    },
    {
      id: 4,
      name: 'Charcoal Detox Mask',
      price: '₹399',
      originalPrice: '₹499',
      rating: 4.6,
      reviews: 78,
      image: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg',
      benefit: 'Deep Pore Cleansing',
      discount: '20% OFF'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bestselling Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most loved skincare essentials, trusted by thousands of happy customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.discount}
                </div>
                
                {hoveredProduct === product.id && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-4 transition-opacity duration-300">
                    <button className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-colors duration-200">
                      <Eye size={20} />
                    </button>
                    <button className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors duration-200">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors duration-200">
                  {product.name}
                </h3>
                
                <p className="text-sm text-pink-600 font-medium mb-3">
                  {product.benefit}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-gray-800">
                      {product.price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                  <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;