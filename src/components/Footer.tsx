import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Quick Links': ['Home', 'Shop', 'About Us', 'Why Fuschia', 'Contact'],
    'Categories': ['Face Care', 'Body Care', 'Hair Care', 'Gift Sets', 'New Arrivals'],
    'Customer Care': ['Track Your Order', 'Shipping Info', 'Returns & Exchanges', 'Size Guide', 'FAQ']
  };

  const certificates = [
    { name: 'Cruelty Free', image: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg' },
    { name: 'Vegan Certified', image: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg' },
    { name: 'Natural Product', image: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                MyFuschia
              </h3>
              <p className="text-sm text-gray-400 mt-1">VEGAN SKINCARE</p>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Handcrafted, vegan skincare products made with love and natural ingredients. 
              Committed to your skin's health and our planet's wellbeing.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-pink-400" />
                <span className="text-gray-300">123 Beauty Street, Mumbai, India 400001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-pink-400" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-pink-400" />
                <span className="text-gray-300">hello@myfuschia.com</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <a href="#" className="bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition-colors duration-200">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Links sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-lg font-semibold mb-4 text-pink-400">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certificates section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <h4 className="text-lg font-semibold mb-6 text-center text-pink-400">Our Certifications</h4>
          <div className="flex justify-center items-center space-x-8">
            {certificates.map((cert, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 mx-auto">
                  <span className="text-xs text-gray-800 font-bold">{cert.name.substring(0, 2)}</span>
                </div>
                <span className="text-xs text-gray-400">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400">
              © 2024 MyFuschia. All rights reserved. | Made with ❤️ in India
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Shipping Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;