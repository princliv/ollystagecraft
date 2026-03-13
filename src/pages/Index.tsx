import CustomCursor from '@/components/CustomCursor';
import GrainOverlay from '@/components/GrainOverlay';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Music from '@/components/Music';
import Shows from '@/components/Shows';
import Merch from '@/components/Merch';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="bg-base min-h-screen">
      <CustomCursor />
      <GrainOverlay />
      <Navbar />
      <Hero />
      <About />
      <Music />
      <Shows />
      <Merch />
      <Booking />
      <Footer />
    </div>
  );
};

export default Index;
