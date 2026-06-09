import {
  PartyPopper,
  Trophy,
  Briefcase,
  Rocket,
  Megaphone,
  LayoutGrid,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ServiceCard {
  icon: LucideIcon;
  category: string;
  name: string;
  desc: string;
}

const services: ServiceCard[] = [
  {
    icon: PartyPopper,
    category: 'Celebrations',
    name: 'Weddings & Social Events',
    desc: 'Weddings, birthday parties, anniversaries, farewells, and family gatherings — we handle every detail so you can enjoy the moment.',
  },
  {
    icon: Trophy,
    category: 'Sports',
    name: 'Cricket Tournaments',
    desc: 'Complete T10/T20 tournament management — team coordination, venue setup, live scoring, umpiring, and trophies. EPL is our flagship.',
  },
  {
    icon: Briefcase,
    category: 'Corporate',
    name: 'Corporate Events',
    desc: 'Annual days, team outings, office parties, and corporate gatherings — professional and stress-free.',
  },
  {
    icon: Rocket,
    category: 'Brand',
    name: 'Product Launches',
    desc: "Create real buzz for your brand's debut with curated launch events, media presence, and on-ground execution.",
  },
  {
    icon: Megaphone,
    category: 'Digital',
    name: 'Marketing & Promotion',
    desc: 'Social media management, content creation, reels, and brand promotion campaigns to grow your presence before, during, and after events.',
  },
  {
    icon: LayoutGrid,
    category: 'Full Production',
    name: 'End-to-End Management',
    desc: 'Concept, vendors, logistics, décor, execution, and documentation — all under one roof. You relax, we deliver.',
  },
];

export default function Services() {
  return (
    <section id="services" className="pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28 text-white relative z-10 flora-divider">
      <div className="max-w-[1440px] mx-auto">
        {/* Badge row */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-black font-semibold flex items-center justify-center" style={{ fontSize: '11px' }}>
            3
          </div>
          <span className="border border-white/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 font-medium text-white/80" style={{ fontSize: '12px' }}>
            What we offer
          </span>
        </div>

        {/* Heading */}
        <h2
          className="px-5 sm:px-8 lg:px-12 font-serif text-white mb-10 sm:mb-14 lg:mb-16"
          style={{
            fontSize: 'clamp(1.75rem, 7vw, 4.2rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
          }}
        >
          End-to-end event
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          management.
        </h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 px-5 sm:px-8 lg:px-12 font-sans">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="flora-card rounded-2xl p-6 sm:p-8"
              >
                {/* Icon area */}
                <div className="mb-5 w-10 h-10 flora-icon-box rounded-xl flex items-center justify-center">
                  <Icon size={18} className="text-[#F26522]" />
                </div>

                {/* Category */}
                <p className="mb-1 uppercase tracking-wide text-white/40" style={{ fontSize: '11px' }}>
                  {s.category}
                </p>

                {/* Name */}
                <p className="mb-2 font-semibold text-white" style={{ fontSize: '15px' }}>
                  {s.name}
                </p>

                {/* Description */}
                <p className="text-white/60" style={{ fontSize: '13px', lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
