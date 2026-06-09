import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hls from 'hls.js';

gsap.registerPlugin(ScrollTrigger);

interface ScrollVideoProps {
  src: string;
}

export default function ScrollVideo({ src }: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [introFading, setIntroFading] = useState(false);
  const videoReadyRef = useRef(false);
  const minTimePassedRef = useRef(false);

  // Minimum intro display time (4 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      minTimePassedRef.current = true;
      // If video already loaded, start fade-out
      if (videoReadyRef.current) {
        setIntroFading(true);
        setTimeout(() => setShowIntro(false), 800);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    const setupScrollTrigger = () => {
      let seekPending = false;
      let currentTarget = 0;

      const doSeek = () => {
        if (!video) return;
        if (video.duration) {
          video.currentTime = currentTarget;
        }
        seekPending = false;
      };

      video.addEventListener('seeked', () => {
        if (seekPending) {
          doSeek();
        }
      });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          if (!video.duration) return;
          currentTarget = self.progress * video.duration;
          
          if (!video.seeking) {
            doSeek();
          } else {
            seekPending = true;
          }
        },
      });
    };

    if (Hls.isSupported()) {
      hls = new Hls({
        maxBufferLength: 120,
        maxMaxBufferLength: 600,
        maxBufferSize: 200 * 1024 * 1024,
        startPosition: 0,
        capLevelToPlayerSize: false,
        startLevel: -1,
        autoStartLoad: true,
      });

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
        const maxLevel = data.levels.length - 1;
        hls!.currentLevel = maxLevel;
        hls!.startLevel = maxLevel;
      });

      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        if (video.duration) {
          const bufferedEnd = video.buffered.length > 0 ? video.buffered.end(video.buffered.length - 1) : 0;
          const p = (bufferedEnd / video.duration) * 100;
          setProgress(Math.min(p, 100));
        }
      });
      
      video.addEventListener('canplay', () => {

        videoReadyRef.current = true;
        setupScrollTrigger();
        // If minimum intro time already passed, start fade-out
        if (minTimePassedRef.current) {
          setIntroFading(true);
          setTimeout(() => setShowIntro(false), 800);
        }
      }, { once: true });
      
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('canplay', () => {
        videoReadyRef.current = true;
        setupScrollTrigger();
        if (minTimePassedRef.current) {
          setIntroFading(true);
          setTimeout(() => setShowIntro(false), 800);
        }
      }, { once: true });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [src]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      const moveX = (e.clientX / window.innerWidth) * 2 - 1;
      const moveY = (e.clientY / window.innerHeight) * 2 - 1;

      gsap.to(wrapperRef.current, {
        x: moveX * -30,
        y: moveY * -30,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {showIntro && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0f07]"
          style={{
            opacity: introFading ? 0 : 1,
            transition: 'opacity 0.8s ease-in-out',
          }}
        >
          {/* Radial glow behind logo */}
          <div
            className="absolute"
            style={{
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(58,79,40,0.35) 0%, transparent 70%)',
              animation: 'introGlow 2s ease-in-out infinite alternate',
            }}
          />

          {/* Logo */}
          <div
            className="relative mb-6"
            style={{
              animation: 'introLogoIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              opacity: 0,
            }}
          >
            <div className="w-24 h-24 rounded-full overflow-hidden bg-white flex items-center justify-center p-1.5 shadow-2xl">
              <img src="/New logo .png" alt="ESSSqube Logo" className="w-full h-full object-cover rounded-full" />
            </div>
          </div>

          {/* Brand Name */}
          <h1
            className="relative font-serif text-white tracking-wider mb-3"
            style={{
              fontSize: 'clamp(1.6rem, 5vw, 2.8rem)',
              animation: 'introTextIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards',
              opacity: 0,
              transform: 'translateY(20px)',
            }}
          >
            ESSSqube Events
          </h1>

          {/* Tagline */}
          <p
            className="relative text-white/50 italic font-sans mb-10"
            style={{
              fontSize: '14px',
              letterSpacing: '0.15em',
              animation: 'introTextIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards',
              opacity: 0,
              transform: 'translateY(20px)',
            }}
          >
            Where Every Moment Becomes a Masterpiece
          </p>

          {/* Progress bar */}
          <div className="relative w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #3a4f28, #F26522)',
              }}
            />
          </div>
          <p
            className="mt-3 text-white/30 font-sans"
            style={{
              fontSize: '11px',
              letterSpacing: '0.2em',
              animation: 'introTextIn 0.6s ease 0.9s forwards',
              opacity: 0,
            }}
          >
            {Math.round(progress)}%
          </p>

          {/* Inline keyframes */}
          <style>{`
            @keyframes introLogoIn {
              0% { opacity: 0; transform: scale(0.3) rotate(-10deg); }
              100% { opacity: 1; transform: scale(1) rotate(0deg); }
            }
            @keyframes introTextIn {
              0% { opacity: 0; transform: translateY(20px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes introGlow {
              0% { opacity: 0.3; transform: scale(0.8); }
              100% { opacity: 0.6; transform: scale(1.2); }
            }
          `}</style>
        </div>
      )}
      <div 
        ref={wrapperRef} 
        className="fixed top-0 left-0 z-0 w-full h-full origin-center scale-[1.05]"
      >
        <video
          ref={videoRef}
          className="object-cover w-full h-full scale-[1.35]"
          muted
          playsInline
          crossOrigin="anonymous"
        />
      </div>
    </>
  );
}
