import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brands = ['SOCIAL EVENTS', 'CRICKET TOURNAMENTS', 'CORPORATE EVENTS', 'PRODUCT LAUNCHES', 'MANAGEMENT'];

export default function GlassPanel() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    // Slide up animation on scroll to bottom
    gsap.fromTo(
      wrapperRef.current,
      { y: '100%' },
      {
        y: '0%',
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current.parentElement,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!panelRef.current) return;
      const moveX = (e.clientX / window.innerWidth) * 2 - 1;
      const moveY = (e.clientY / window.innerHeight) * 2 - 1;

      gsap.to(panelRef.current, {
        x: moveX * 20,
        y: moveY * 20,
        rotationY: moveX * 4,
        rotationX: -moveY * 4,
        duration: 1,
        ease: 'power3.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="absolute bottom-0 left-0 flex items-end justify-center w-full h-screen p-4 pb-8 md:p-12 md:pb-12 pointer-events-none"
    >
      <div
        className="w-full max-w-[1250px] h-[900px] max-h-[85vh] pointer-events-auto"
        style={{ perspective: '1000px' }}
      >
        <div
          ref={panelRef}
          className="relative flex flex-col justify-between w-full h-full overflow-hidden rounded-3xl"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.16)',
            backdropFilter: 'blur(160px)',
            WebkitBackdropFilter: 'blur(160px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {/* Main Content Area */}
          <div className="flex flex-col items-center justify-center flex-1 px-6 text-center md:px-12">
            <p className="mb-4 text-base italic text-white/70 font-serif md:text-lg md:mb-6">
              About ESSSqube
            </p>
            <h2 className="w-full max-w-[1000px] mx-auto text-4xl leading-[1.1] tracking-tight text-white font-serif md:text-6xl lg:text-[96px] lg:leading-[92.6px]">
              Your Vision Becomes Ours, United By Expertise And Driven By Excellence. We Craft Experience Not Just Events With Precision and Passion.
            </h2>
          </div>

          {/* Marquee Area */}
          <div className="flex w-full py-6 overflow-hidden border-t border-white/10 shrink-0">
            {/* Duplicate 4 times for seamless loop */}
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center justify-around w-full shrink-0 animate-marquee">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="text-sm font-semibold tracking-widest text-white uppercase transition-opacity duration-300 opacity-40 font-sans hover:opacity-100 px-8"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
