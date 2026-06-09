interface EventCard {
  image: string;
  title: string;
  category: string;
}

const events: EventCard[] = [
  {
    image: '/events/wedding-ceremony.png',
    title: 'Royal Wedding Ceremony',
    category: 'Wedding',
  },
  {
    image: '/events/wedding-reception.png',
    title: 'Grand Reception Night',
    category: 'Wedding',
  },
  {
    image: '/events/mehendi-ceremony.png',
    title: 'Mehendi Celebration',
    category: 'Wedding',
  },
  {
    image: '/events/sangeet-night.png',
    title: 'Sangeet Night',
    category: 'Wedding',
  },
  {
    image: '/events/wedding-decor.png',
    title: 'Floral Wedding Décor',
    category: 'Wedding',
  },
  {
    image: '/events/corporate-event.png',
    title: 'Corporate Awards Gala',
    category: 'Corporate',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
    title: 'Destination Wedding',
    category: 'Wedding',
  },
  {
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80',
    title: 'Engagement Ceremony',
    category: 'Wedding',
  },
  {
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    title: 'Birthday Bash',
    category: 'Celebration',
  },
  {
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
    title: 'EPL Cricket Tournament',
    category: 'Sports',
  },
  {
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80',
    title: 'Haldi Ceremony',
    category: 'Wedding',
  },
];

export default function PastEvents() {
  // Duplicate events for seamless loop
  const allEvents = [...events, ...events];

  return (
    <section
      id="events"
      className="pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28 text-white relative z-10 flora-divider overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Badge row */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <div
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-black font-semibold flex items-center justify-center"
            style={{ fontSize: '11px' }}
          >
            2
          </div>
          <span
            className="border border-white/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 font-medium text-white/80"
            style={{ fontSize: '12px' }}
          >
            What we've done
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
          Our events
        </h2>
      </div>

      {/* Marquee slider — Row 1 (moves left) */}
      <div className="relative mb-5">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--flora-edge, #1a2614), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--flora-edge, #1a2614), transparent)' }} />

        <div className="flex event-marquee">
          {allEvents.map((event, idx) => (
            <div
              key={`row1-${idx}`}
              className="flex-shrink-0 px-2"
              style={{ width: '260px' }}
            >
              <div className="flora-card rounded-xl overflow-hidden group cursor-pointer">
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="px-3 py-3">
                  <p
                    className="uppercase tracking-wider text-white/40 font-sans mb-1"
                    style={{ fontSize: '10px' }}
                  >
                    {event.category}
                  </p>
                  <p
                    className="font-semibold text-white font-sans truncate"
                    style={{ fontSize: '13px' }}
                  >
                    {event.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee slider — Row 2 (moves right, reversed order) */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--flora-edge, #1a2614), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--flora-edge, #1a2614), transparent)' }} />

        <div className="flex event-marquee-reverse">
          {[...allEvents].reverse().map((event, idx) => (
            <div
              key={`row2-${idx}`}
              className="flex-shrink-0 px-2"
              style={{ width: '260px' }}
            >
              <div className="flora-card rounded-xl overflow-hidden group cursor-pointer">
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="px-3 py-3">
                  <p
                    className="uppercase tracking-wider text-white/40 font-sans mb-1"
                    style={{ fontSize: '10px' }}
                  >
                    {event.category}
                  </p>
                  <p
                    className="font-semibold text-white font-sans truncate"
                    style={{ fontSize: '13px' }}
                  >
                    {event.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
