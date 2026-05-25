import React from 'react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import AboutPreview from '../components/AboutPreview';
import Testimonials from '../components/Testimonials';
import Location from '../components/Location';

const Home = () => {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <AboutPreview />
      <Testimonials />
      <Location />
    </div>
  );
};

export default Home;