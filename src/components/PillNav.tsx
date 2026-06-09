import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useNavigate, useLocation } from 'react-router-dom';
import './PillNav.css';

gsap.registerPlugin(ScrollToPlugin);

const navItems = [
  { label: 'EVENTS', action: '#events' },
  { label: 'SERVICES', action: '#services' },
  { label: 'PARTNERS', action: '#vendors' },
  { label: 'CONTACT', action: '#contact' },
  { label: 'CAREERS', action: '/careers' },
];

export default function PillNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Initial load animation
    if (logoRef.current && containerRef.current) {
      gsap.fromTo(logoRef.current, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(1.7)' });
      gsap.fromTo(
        containerRef.current,
        { width: 0, opacity: 0 },
        { width: 'auto', opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  const handleNavClick = (action: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (action.startsWith('/')) {
      navigate(action);
      window.scrollTo(0, 0);
    } else {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(action);
          if (element) {
            gsap.to(window, { duration: 2, scrollTo: element, ease: 'power3.inOut' });
          }
        }, 100);
      } else {
        const element = document.querySelector(action);
        if (element) {
          gsap.to(window, { duration: 2, scrollTo: element, ease: 'power3.inOut' });
        }
      }
    }
  };

  const handlePillEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const pill = e.currentTarget;
    
    if ((pill as any)._tl) {
      (pill as any)._tl.play();
      return;
    }

    const circle = pill.querySelector('.hover-circle') as HTMLElement;
    const labelHover = pill.querySelector('.pill-label-hover') as HTMLElement;
    const label = pill.querySelector('.pill-label') as HTMLElement;

    if (!circle || !label || !labelHover) return;

    const w = pill.offsetWidth;
    const h = pill.offsetHeight;
    const R = (w * w / 4 + h * h) / (2 * h);
    const D = 2 * R + 2;
    const delta = R - Math.sqrt(R * R - w * w / 4) + 1;

    gsap.set(circle, {
      width: D,
      height: D,
      bottom: -delta,
      left: w / 2 - R - 1,
      transformOrigin: `50% ${D - delta}px`,
      scale: 0,
    });

    const tl = gsap.timeline({ paused: true });
    tl.to(circle, { scale: 3, duration: 0.3, ease: 'power2.out' }, 0)
      .to(label, { y: '-100%', duration: 0.3, ease: 'power2.inOut' }, 0)
      .fromTo(labelHover, { y: '100%' }, { y: '0%', duration: 0.3, ease: 'power2.inOut' }, 0);
      
    (pill as any)._tl = tl;
    tl.play();
  };

  const handlePillLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const pill = e.currentTarget;
    const tl = (pill as any)._tl;
    if (tl) {
      tl.reverse();
    }
  };

  return (
    <div className="pill-nav-container">
      <nav className="pill-nav">
        {/* Logo */}
        <div
          ref={logoRef}
          onClick={() => { navigate('/'); window.scrollTo(0, 0); }}
          className="pill-logo flex items-center justify-center overflow-hidden p-1 bg-white cursor-pointer"
        >
          <img src="/New logo .png" alt="ESSSqube Logo" className="w-full h-full object-cover rounded-full" />
        </div>

        {/* Nav Items */}
        <div ref={containerRef} className="pill-nav-items overflow-hidden ml-2">
          {/* Desktop Nav */}
          <ul className="pill-list desktop-only">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.action}
                  className="pill"
                  onMouseEnter={handlePillEnter}
                  onMouseLeave={handlePillLeave}
                  onClick={(e) => handleNavClick(item.action, e)}
                >
                  <div className="hover-circle"></div>
                  <div className="label-stack">
                    <span className="pill-label">{item.label}</span>
                    <span className="pill-label-hover">{item.label}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Nav Toggle */}
          <div className="mobile-only">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span
                className="hamburger-line transition-transform duration-300"
                style={{
                  transform: mobileMenuOpen ? 'rotate(45deg) translateY(4px)' : 'none',
                }}
              />
              <span
                className="hamburger-line transition-transform duration-300"
                style={{
                  transform: mobileMenuOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Popover */}
      <div
        className="mobile-menu-popover"
        style={{
          visibility: mobileMenuOpen ? 'visible' : 'hidden',
          opacity: mobileMenuOpen ? 1 : 0,
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'all 0.3s ease',
        }}
      >
        <ul className="mobile-menu-list">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.action}
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(item.action, e)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
