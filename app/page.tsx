// pages/index.tsx
import Navbar from '../components/Navbar';
import HeroSection from '@/components/Hero';
import ProjectsSection from '@/components/History';
import TemplateManager from './history/page';
import Footer from '@/components/Footer';
import TopResultsSlider from '@/components/Slider';
import ImageEditOptions from '@/components/EditImage';
import SupportMyWork from '@/components/Support';

const HomePage: React.FC = () => {
  return (
    // Main container with relative positioning and black background
    <div className="min-h-screen w-full relative bg-black font-sans">
      
      {/* Crimson Shadow Background with Top Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 140, 0, 0.15), rgba(147, 0, 255, 0.15) 50%, transparent 70%), #000000"
        }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="sticky top-0 z-50">
          <Navbar />
        </div>
        <main className="flex-grow">
          <HeroSection />
          <ImageEditOptions />
          <TopResultsSlider />
          <SupportMyWork />
        </main>
        <Footer />
      </div>
      
    </div>
  );
};

export default HomePage;