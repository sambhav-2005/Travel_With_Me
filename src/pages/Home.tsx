import React from 'react';
import Header from '../components/Header/Header';
import SearchSection from '../components/SearchSection/SearchSection';
import Hero from '../components/Hero/Hero';
import Destinations from '../components/Destinations/Destinations';
import FeaturedTours from '../components/FeaturedTours/FeaturedTours';
import Footer from '../components/Footer/Footer';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <SearchSection />
      <Hero />
      <Destinations />
      <FeaturedTours />
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Home;