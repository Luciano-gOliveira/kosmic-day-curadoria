import { Anton, Space_Mono } from 'next/font/google';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeBar from './components/MarqueeBar';
import DiferenciaisSection from './components/DiferenciaisSection';
import QuemUsaSection from './components/QuemUsaSection';
import FaleConoscoSection from './components/FaleConoscoSection';
import Footer from './components/Footer';

const displayFont = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
});

const monoFont = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
});

export default function HomePage() {
  return (
    <main
      className={`${displayFont.variable} ${monoFont.variable} relative min-h-screen bg-[#0c0d0c] text-[#F3F4F6] overflow-x-hidden font-sans`}
    >
      <Navbar />
      <HeroSection />
      <MarqueeBar />
      <DiferenciaisSection />
      <QuemUsaSection />
      <FaleConoscoSection />
      <Footer/>
    </main>
  );
}