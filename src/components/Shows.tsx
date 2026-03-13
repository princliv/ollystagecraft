import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
  { date: '22 MAR', year: '2025', venue: 'Amnesia', city: 'Ibiza', event: 'Opening Night' },
  { date: '05 APR', year: '2025', venue: 'Fabric', city: 'London', event: 'Room 1 Takeover' },
  { date: '19 APR', year: '2025', venue: 'Tresor', city: 'Berlin', event: 'Nacht Session' },
  { date: '03 MAY', year: '2025', venue: 'Robert Johnson', city: 'Frankfurt', event: 'Afterhours' },
  { date: '17 MAY', year: '2025', venue: 'Cocoricò', city: 'Riccione', event: 'Iconic Summer' },
  { date: '28 JUN', year: '2025', venue: 'Sónar Festival', city: 'Barcelona', event: 'Main Stage' },
];

const Shows = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rows = sectionRef.current?.querySelectorAll('.event-row');
    if (rows) {
      gsap.from(rows, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        x: 80, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
      });
    }
  }, []);

  return (
    <section id="shows" ref={sectionRef} className="bg-base py-24 md:py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <span className="label-caps text-gold block mb-6">003 — LIVE</span>
        <h2 className="font-display text-6xl md:text-8xl font-bold text-main mb-2">On Tour</h2>
        <p className="font-body text-base text-dim mb-16">Catch Olly Esse live across Europe</p>

        <div className="space-y-0">
          {EVENTS.map((ev, i) => (
            <div key={i}>
              <div className="gold-line" />
              <div className="event-row grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-6 md:py-8 group">
                {/* Date */}
                <div className="md:col-span-2">
                  <span className="font-display text-3xl md:text-5xl font-bold text-gold">{ev.date}</span>
                  <span className="block label-caps text-dim mt-1">{ev.year}</span>
                </div>
                {/* Venue */}
                <div className="md:col-span-4">
                  <span className="font-display text-xl md:text-2xl text-main">{ev.venue}</span>
                  <span className="block font-body text-sm text-rose-accent mt-0.5">{ev.city}</span>
                </div>
                {/* Event name */}
                <div className="md:col-span-3">
                  <span className="label-caps text-dim">{ev.event}</span>
                </div>
                {/* CTA */}
                <div className="md:col-span-3 md:text-right">
                  <button className="btn-ghost-gold inline-flex items-center gap-2 py-3 px-6 text-[10px]">
                    GET TICKETS <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="gold-line" />
        </div>

        {/* Map teaser */}
        <div className="mt-16 relative h-48 md:h-64 overflow-hidden" style={{ borderRadius: '4px' }}>
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 30% 50%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 40%, rgba(201,168,76,0.05) 0%, transparent 40%)',
              filter: 'blur(1px)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-2xl md:text-4xl italic text-dim opacity-30">World Tour 2025</span>
          </div>
          {/* Gold dots for cities */}
          {[
            { left: '38%', top: '45%' },
            { left: '45%', top: '35%' },
            { left: '48%', top: '38%' },
            { left: '47%', top: '42%' },
            { left: '43%', top: '48%' },
            { left: '40%', top: '42%' },
          ].map((pos, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-pulse"
              style={{ left: pos.left, top: pos.top, background: 'var(--accent-gold)', boxShadow: '0 0 8px rgba(201,168,76,0.5)' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shows;
