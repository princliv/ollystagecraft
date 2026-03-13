import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutPortrait from '@/assets/about-portrait.jpg';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 320, suffix: 'K', label: 'FOLLOWERS' },
  { value: 150, suffix: '+', label: 'SHOWS' },
  { value: 8, suffix: '', label: 'COUNTRIES' },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (leftRef.current) {
      gsap.from(leftRef.current, {
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%', once: true },
        x: -60, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
    }
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        scrollTrigger: { trigger: imageRef.current, start: 'top 80%', once: true },
        scale: 1.1, opacity: 0, duration: 1, ease: 'power2.out',
      });
    }
    if (statsRef.current) {
      const numbers = statsRef.current.querySelectorAll('.stat-number');
      numbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target') || '0');
        gsap.fromTo(el,
          { textContent: '0' },
          {
            textContent: target,
            duration: 2,
            snap: { textContent: 1 },
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });
    }
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative bg-base py-24 md:py-32 px-8 md:px-16 overflow-hidden">
      <span className="absolute top-1/2 left-0 -translate-y-1/2 font-display text-[200px] md:text-[300px] font-bold text-main pointer-events-none select-none" style={{ opacity: 0.03 }}>
        OLLY
      </span>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div ref={leftRef} className="md:col-span-7">
          <span className="label-caps text-gold block mb-6">001 — ABOUT</span>
          <h2 className="font-display">
            <span className="block text-4xl md:text-6xl italic text-dim">The Sound of</span>
            <span className="block text-5xl md:text-7xl font-bold text-gold mt-1">Milano</span>
          </h2>
          <p className="font-body text-base leading-relaxed text-dim mt-8 max-w-xl" style={{ lineHeight: 1.8 }}>
            Olly Esse is a Milan-born DJ, electronic music producer, and digital influencer who has redefined
            the Italian underground scene. Known for her genre-defying sets that blend tech-house, melodic
            techno, and afro beats, Olly has performed at iconic venues from Amnesia Ibiza to Berlin's Tresor.
            With over 320K followers across platforms, she brings the energy of the dancefloor to the digital world.
          </p>

          <div ref={statsRef} className="flex gap-12 mt-12">
            {STATS.map(stat => (
              <div key={stat.label}>
                <span className="font-display text-3xl md:text-4xl font-bold text-gold">
                  <span className="stat-number" data-target={stat.value}>0</span>
                  {stat.suffix}
                </span>
                <span className="block label-caps text-dim mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={imageRef} className="md:col-span-5 relative">
          <div className="relative">
            <div
              className="absolute top-3 left-3 w-full h-full"
              style={{ border: '1px solid rgba(201, 168, 76, 0.3)', borderRadius: '4px' }}
            />
            <img
              src={aboutPortrait}
              alt="Olly Esse portrait"
              className="relative w-full aspect-[3/4] object-cover"
              style={{ borderRadius: '4px', filter: 'brightness(0.8) saturate(0.9)' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
