import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 }); // for the lerp ring
  const frame = useRef(null);

  useEffect(() => {
    // Hide native cursor implicitly via CSS (.cursor-none), but this adds logic for tracking
    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      
      // Dot is exact
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    const loop = () => {
      // Lerp for the ring
      // 200ms lerp approximation
      pos.current.x += (mouse.current.x - pos.current.x) * 0.15;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.15;
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      
      frame.current = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    frame.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-[#3b6fff] rounded-full pointer-events-none z-[99999]"
        style={{ willChange: 'transform' }}
      />
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-[36px] h-[36px] border-[1.5px] border-[#3b6fff]/40 rounded-full pointer-events-none z-[99998]"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
