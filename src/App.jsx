import React from 'react';
import Navbar from './components/Navbar';
import OfferBanner from './components/OfferBanner';
import Hero from './components/Hero';
import ProductRow from './components/ProductRow';
import Section from './components/Section';
import Footer from './components/Footer';
import LatestSection from './components/LatestSection';
import AppleStoreDifference from './components/AppleStoreDifference';
import AppleStoreScrollableCards from './components/AppleStoreScrollableCards';
import OffersSection from './components/OffersSection';

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <OfferBanner />
      <Hero />
      <ProductRow />
      <LatestSection />
      <AppleStoreDifference />
      <AppleStoreScrollableCards />
      <OffersSection />
      <Footer />
    </div>
  );
}

export default App;
