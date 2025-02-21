import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer'; // ✅ Fix: Add closing quote and semicolon

export default function Home() {
  return (
    <div className='bg-green-500'>
      <Hero />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}
