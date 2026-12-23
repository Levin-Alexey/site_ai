import { useEffect, useRef } from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import BrandMarquee from './components/sections/BrandMarquee';
import Problem from './components/sections/Problem';
import Solution from './components/sections/Solution';
import Capabilities from './components/sections/Capabilities';
import UseCases from './components/sections/UseCases';
import Architecture from './components/sections/Architecture';
import ContactOptions from './components/sections/ContactOptions';
import FinalCTA from './components/sections/FinalCTA';
import Footer from './components/sections/Footer';
import PriceList from './components/PriceList';

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      root.style.setProperty('--page-progress', progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (window.location.pathname === '/price-list' || window.location.pathname === '/price-list/') {
    return <PriceList />;
  }

  return (
    <div ref={rootRef} className="site-pattern-background min-h-screen font-sans text-slate-900 selection:bg-blue-500/30 selection:text-blue-900 scroll-smooth">
      <div className="scroll-backdrop" aria-hidden="true">
        <div className="scroll-backdrop__blob scroll-backdrop__blob--gold"></div>
        <div className="scroll-backdrop__blob scroll-backdrop__blob--peach"></div>
        <div className="scroll-backdrop__blob scroll-backdrop__blob--sage"></div>
        <div className="scroll-backdrop__grid"></div>
      </div>
      <Navbar />
      <Hero />
      <BrandMarquee />
      <Problem />
      <Solution />
      <Capabilities />
      <Architecture />
      <UseCases />
      <ContactOptions />
      <FinalCTA />
      <Footer />
    </div>
  );
}
