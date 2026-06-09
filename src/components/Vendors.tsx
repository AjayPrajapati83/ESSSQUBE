import {
  UtensilsCrossed,
  Building2,
  Flower2,
  Car,
  Camera,
  Music,
  Sparkles,
  Speaker,
  Gift,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface VendorCard {
  icon: LucideIcon;
  category: string;
  name: string;
  desc: string;
}

const vendors: VendorCard[] = [
  {
    icon: UtensilsCrossed,
    category: 'Food & Catering',
    name: 'Food Vendor Partners',
    desc: 'From chaat stalls to full buffet setups — we have trusted local caterers who match any budget and cuisine preference.',
  },
  {
    icon: Building2,
    category: 'Venue',
    name: 'Banquet Halls',
    desc: 'A network of banquet halls across Borivali and Western Mumbai, ranging from intimate indoor spaces to large open venues.',
  },
  {
    icon: Flower2,
    category: 'Decor',
    name: 'Decoration Vendors',
    desc: 'Balloon artists, floral decorators, theme designers — we coordinate end-to-end décor that matches your vision and budget.',
  },
  {
    icon: Car,
    category: 'Travel & Logistics',
    name: 'Travel Vendors',
    desc: 'Reliable transport partners for guest pickups, team travel, and equipment logistics on the day of your event.',
  },
  {
    icon: Camera,
    category: 'Documentation',
    name: 'Photo & Video',
    desc: 'In-house documentation via trusted photographers and videographers capturing every moment of your celebration.',
  },
  {
    icon: Music,
    category: 'Entertainment',
    name: 'Artist & DJ Booking',
    desc: 'Live singers, DJs, emcees and performers — we book the right act for your event size and genre.',
  },
  {
    icon: Sparkles,
    category: 'Beauty',
    name: 'Makeup & Styling',
    desc: 'Professional makeup artists, hair stylists, and draping experts for weddings and special occasions.',
  },
  {
    icon: Speaker,
    category: 'Technical',
    name: 'Sound & Lighting',
    desc: 'Top-tier AV equipment, trussing, ambient lighting, and technical support for flawless production quality.',
  },
  {
    icon: Gift,
    category: 'Stationery',
    name: 'Invitations & Favors',
    desc: 'Customized event invitations, personalized guest favors, and creative welcome hampers for a lasting impression.',
  },
];

export default function Vendors() {
  return (
    <section id="vendors" className="pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28 text-white relative z-10 flora-divider">
      <div className="max-w-[1440px] mx-auto">
        {/* Badge row */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-black font-semibold flex items-center justify-center" style={{ fontSize: '11px' }}>
            4
          </div>
          <span className="border border-white/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 font-medium text-white/80" style={{ fontSize: '12px' }}>
            Our vendor network
          </span>
        </div>

        {/* Heading */}
        <h2
          className="px-5 sm:px-8 lg:px-12 font-serif text-white mb-5"
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 3.2rem)',
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          }}
        >
          Trusted partners,
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          every time.
        </h2>

        {/* Subtext */}
        <p className="px-5 sm:px-8 lg:px-12 mb-12 sm:mb-16 text-white/60 font-sans max-w-[560px]" style={{ fontSize: '14px', lineHeight: 1.6 }}>
          We work with a curated network of reliable local vendors so every part of your event is handled by experts.
        </p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 px-5 sm:px-8 lg:px-12 font-sans">
          {vendors.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.name}
                className="flora-card rounded-2xl p-6 sm:p-7 cursor-default"
              >
                {/* Icon area */}
                <div className="mb-5 w-10 h-10 flora-icon-box rounded-xl flex items-center justify-center">
                  <Icon size={18} className="text-[#F26522]" />
                </div>

                {/* Category */}
                <p className="mb-1 uppercase tracking-wide text-white/40" style={{ fontSize: '11px' }}>
                  {v.category}
                </p>

                {/* Name */}
                <p className="mb-2 font-semibold text-white" style={{ fontSize: '15px' }}>
                  {v.name}
                </p>

                {/* Description */}
                <p className="text-white/60" style={{ fontSize: '13px', lineHeight: 1.6 }}>
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
