import { useState, useEffect } from 'react';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Scene1_Hero from './components/Scene1_Hero';
import Scene2_Manifesto from './components/Scene2_Manifesto';
import Scene3_Committees from './components/Scene3_Committees';
import Scene4_Countries from './components/Scene4_Countries';
import Scene5_Timeline from './components/Scene5_Timeline';
import Scene6_Team from './components/Scene6_Team';
import Scene7_Sponsors from './components/Scene7_Sponsors';
import Scene8_Awards from './components/Scene8_Awards';
import Scene9_CTA from './components/Scene9_CTA';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis for smooth scroll on mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative w-full">
      {/* 
        Background Lines Setup 
        Global background mapping is in index.css 
      */}
      <div className="bg-lines"></div>

      <CustomCursor />
      
      <Loader onComplete={() => setLoading(false)} />

      <Navbar show={!loading} />

      <main style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.6s ease-in-out' }}>
        <Scene1_Hero />
        <Scene2_Manifesto />
        <Scene3_Committees />
        <Scene4_Countries />
        <Scene5_Timeline />
        <Scene6_Team />
        <Scene7_Sponsors />
        <Scene8_Awards />
        <Scene9_CTA />
      </main>
    </div>
  );
}
