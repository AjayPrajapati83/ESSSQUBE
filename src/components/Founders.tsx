import { Phone } from 'lucide-react';

interface Founder {
  initials: string;
  avatarBg: string;
  name: string;
  role: string;
  quote: string;
  phone?: string;
  phoneHref?: string;
}

const founders: Founder[] = [
  {
    initials: 'SP',
    avatarBg: 'bg-[#F26522]',
    name: 'Shree Pillay',
    role: 'Co-founder & Lead',
    quote: 'Passionate about creating experiences that leave lasting impressions.',
    phone: '+91 73043 83036',
    phoneHref: 'tel:+917304383036',
  },
  {
    initials: 'SC',
    avatarBg: 'bg-white/20',
    name: 'Sarvambh Churmure',
    role: 'Co-founder',
    quote: 'Dedicated to bringing innovation and creativity to every event.',
    phone: '+91 72495 59940',
    phoneHref: 'tel:+917249559940',
  },
  {
    initials: 'ST',
    avatarBg: 'bg-white/10',
    name: 'Sachin Tiwari',
    role: 'Co-founder',
    quote: 'Committed to excellence and client satisfaction in every detail.',
    phone: '+91 90762 63616',
    phoneHref: 'tel:+919076263616',
  },
  {
    initials: 'AP',
    avatarBg: 'bg-white/5',
    name: 'Ajay Prajapati',
    role: 'Team Member',
    quote: 'Ensuring every event runs flawlessly from start to finish.',
  },
  {
    initials: 'PS',
    avatarBg: 'bg-white/10',
    name: 'Pratham Shinde',
    role: 'Team Member',
    quote: 'Bringing creative ideas to life through meticulous planning.',
  },
  {
    initials: 'BG',
    avatarBg: 'bg-white/5',
    name: 'Bhavesh Gamare',
    role: 'Team Member',
    quote: 'Dedicated to operational excellence and guest satisfaction.',
  },
  {
    initials: 'S',
    avatarBg: 'bg-white/10',
    name: 'Sanskar',
    role: 'Team Member',
    quote: 'Always ready to go the extra mile for a perfect event.',
  },
  {
    initials: 'YN',
    avatarBg: 'bg-white/5',
    name: 'Yash Nigudkar',
    role: 'Team Member',
    quote: 'Crafting unforgettable moments through precise execution.',
  },
  {
    initials: 'HT',
    avatarBg: 'bg-white/10',
    name: 'Harshal Thakur',
    role: 'Team Member',
    quote: 'Managing logistics to deliver seamless event experiences.',
  },
  {
    initials: 'TM',
    avatarBg: 'bg-white/5',
    name: 'Tanmay Mane',
    role: 'Team Member',
    quote: 'Adding that special touch of coordination and care.',
  },
];

export default function Founders() {
  // Duplicate for seamless loop
  const allFounders = [...founders, ...founders];

  return (
    <section className="pt-0 pb-16 sm:pb-20 lg:pb-28 overflow-hidden text-white relative z-10 flora-divider">
      {/* Background team image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Our team.png"
          alt="Our team"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/55" />
        {/* Top and bottom gradient blending into flora-bg */}
        <div
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, #1a2614, transparent)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #1a2614, transparent)' }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto -mt-4 sm:-mt-8 lg:-mt-12">
        {/* Badge row */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-black font-semibold flex items-center justify-center" style={{ fontSize: '11px' }}>
            5
          </div>
          <span className="border border-white/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 font-medium text-white/80" style={{ fontSize: '12px' }}>
            Meet the team
          </span>
        </div>

        <h2
          className="px-5 sm:px-8 lg:px-12 font-serif text-white mb-12 sm:mb-16 lg:mb-20"
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 3.2rem)',
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          }}
        >
          The people behind every smile.
        </h2>
      </div>


      {/* Marquee slider — Row 2 (moves right, reversed) */}
      <div className="relative z-10 mt-64 sm:mt-80 lg:mt-[550px]">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(26,38,20,0.85), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, rgba(26,38,20,0.85), transparent)' }} />

        <div className="flex team-marquee-reverse">
          {[...allFounders].reverse().map((f, idx) => (
            <div
              key={`row2-${idx}`}
              className="flex-shrink-0 px-2"
              style={{ width: '280px' }}
            >
              <div className="team-glass-card rounded-2xl p-4 flex flex-col h-full">
                {/* Header: Avatar + Name/Role */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-white ${f.avatarBg}`}
                    style={{ fontSize: '12px' }}
                  >
                    {f.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-0.5" style={{ fontSize: '14px' }}>
                      {f.name}
                    </p>
                    <p className="text-white/50" style={{ fontSize: '10px', letterSpacing: '0.04em' }}>
                      {f.role}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <p
                  className="flex-1 text-white/70 italic border-l-2 border-white/15 pl-3"
                  style={{ fontSize: '12px', lineHeight: 1.5 }}
                >
                  {f.quote}
                </p>

                {/* Phone */}
                {f.phone && f.phoneHref && (
                  <a
                    href={f.phoneHref}
                    className="mt-3 text-white/80 font-medium flex items-center gap-2 hover:text-[#F26522] transition-colors duration-200"
                    style={{ fontSize: '11px' }}
                  >
                    <Phone size={11} className="text-white/40" />
                    {f.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
