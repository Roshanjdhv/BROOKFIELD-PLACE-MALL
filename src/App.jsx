import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import WhyBrookfield from './sections/WhyBrookfield';
import RetailExperience from './sections/RetailExperience';
import DiningLifestyle from './sections/DiningLifestyle';
import Attractions from './sections/Attractions';
import BookingModule from './sections/BookingModule';
import Sponsorship from './sections/Sponsorship';
import LeasingModule from './sections/LeasingModule';
import Architecture from './sections/Architecture';
import Footer from './components/Footer';
import Admin from './pages/Admin';
import Shopping from './pages/Shopping';
import FoodDrink from './pages/FoodDrink';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  if (currentPath === '/admin') return <Admin />;
  if (currentPath === '/shopping') return (
    <div className="bg-luxury-black min-h-screen text-luxury-white">
      <Navbar />
      <Shopping />
      <Footer />
    </div>
  );
  if (currentPath === '/food-drink') return (
    <div className="bg-luxury-black min-h-screen text-luxury-white">
      <Navbar />
      <FoodDrink />
      <Footer />
    </div>
  );

  return (
    <div className="bg-luxury-black min-h-screen text-luxury-white selection:bg-gold selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <WhyBrookfield />
        <RetailExperience />
        <DiningLifestyle />
        <Architecture />
        <Attractions />
        <BookingModule />
        <Sponsorship />
        <LeasingModule />
      </main>
      <Footer />
    </div>
  );
}

export default App;
