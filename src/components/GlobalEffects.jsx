import { useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './CustomCursor';

export default function GlobalEffects() {
  // Initialize Lenis for smooth scroll on mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
      prevent: (node) =>
        node?.closest?.('[data-lenis-prevent], [data-lenis-prevent-wheel]') != null,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* 
        Background Lines Setup 
        Global background mapping is in index.css 
      */}
      <div className="bg-lines"></div>
      <CustomCursor />
    </>
  );
}
