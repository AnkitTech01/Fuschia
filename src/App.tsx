import React, { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import USPSection from './components/USPSection';
import FeaturedProducts from './components/FeaturedProducts';
import WhyFuschia from './components/WhyFuschia';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSlider />
        <USPSection />
        <FeaturedProducts />
        <WhyFuschia />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;