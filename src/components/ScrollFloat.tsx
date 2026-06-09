import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollFloat.css';

gsap.registerPlugin(ScrollTrigger);

interface ScrollFloatProps {
  children: string;
}

export default function ScrollFloat({ children }: ScrollFloatProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char');
    
    gsap.fromTo(
      chars,
      {
        opacity: 1,
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        transformOrigin: '50% 0%',
      },
      {
        opacity: 0,
        yPercent: 250,
        scaleY: 1.2,
        scaleX: 0.9,
        stagger: 0.05,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: '+=1000',
          scrub: 1.5,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const lines = children.split('\n');

  return (
    <div className="fixed inset-0 flex flex-col justify-end p-4 pointer-events-none z-10 md:p-8">
      <div 
        ref={containerRef}
        className="font-dirtyline text-white leading-[0.85] scroll-float-text"
        style={{ fontSize: 'clamp(4rem, 15vw, 317px)', letterSpacing: '0%' }}
      >
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} style={{ display: 'block' }}>
            {line.split(' ').map((word, wordIndex) => (
              <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                {word.split('').map((char, charIndex) => (
                  <span key={charIndex} className="char" style={{ display: 'inline-block' }}>
                    {char}
                  </span>
                ))}
                {wordIndex < line.split(' ').length - 1 && '\u00A0'}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
