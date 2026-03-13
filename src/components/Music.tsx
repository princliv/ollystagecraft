import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import album1 from '@/assets/album-1.jpg';
import album2 from '@/assets/album-2.jpg';
import album3 from '@/assets/album-3.jpg';
import reel1 from '@/assets/reel-1.jpg';
import reel2 from '@/assets/reel-2.jpg';
import reel3 from '@/assets/reel-3.jpg';
import reel4 from '@/assets/reel-4.jpg';

gsap.registerPlugin(ScrollTrigger);

const RELEASES = [
  { title: 'Notte Infinita', date: 'Mar 2025', img: album1 },
  { title: 'Sotto Le Stelle', date: 'Jan 2025', img: album2 },
  { title: 'Milano 3AM', date: 'Nov 2024', img: album3 },
];

const CONTENT = [
  { title: 'DJ Set Recap', img: reel1 },
  { title: 'Studio Vlog', img: reel2 },
  { title: 'Behind the Scenes', img: reel3 },
  { title: 'Festival Highlights', img: reel4 },
];

const Music = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.music-card');
    if (cards) {
      gsap.from(cards, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        y: 60, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      });
    }
  }, []);

  return (
    <section id="music" ref={sectionRef} className="bg-base-secondary py-24 md:py-32 px-8 md:px-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.03) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="label-caps text-gold block mb-6">002 — DISCOGRAPHY &amp; CONTENT</span>
          <h2 className="font-display">
            <span className="text-6xl md:text-8xl italic text-dim">Sound</span>{' '}
            <span className="text-6xl md:text-8xl text-outline">Archive</span>
          </h2>
        </div>

        {/* Latest Releases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {RELEASES.map((release, i) => (
            <div
              key={i}
              className="music-card glass group hover:-translate-y-2 transition-all duration-300"
              style={{ borderRadius: '4px', borderColor: 'rgba(201, 168, 76, 0.1)' }}
            >
              <div className="relative overflow-hidden" style={{ borderRadius: '4px 4px 0 0' }}>
                <img
                  src={release.img}
                  alt={release.title}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ filter: 'brightness(0.7)' }}
                  loading="lazy"
                />
                <button className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center rounded-full border border-primary/30 text-gold hover:bg-primary/20 transition-colors">
                  <Play size={16} fill="currentColor" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-main">{release.title}</h3>
                <p className="label-caps text-dim mt-1">{release.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mixes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {['LATEST MIX 2024', 'IBIZA LIVE SET'].map((label, i) => (
            <div key={i} className="music-card glass p-6" style={{ borderRadius: '4px' }}>
              <span className="label-caps text-gold block mb-4">{label}</span>
              <div className="w-full h-32 rounded bg-secondary/50 flex items-center justify-center">
                <span className="text-dim font-body text-sm">SoundCloud Embed</span>
              </div>
            </div>
          ))}
        </div>

        {/* Content / Reels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CONTENT.map((item, i) => (
            <div
              key={i}
              className="music-card relative aspect-[9/16] overflow-hidden group"
              style={{ borderRadius: '4px' }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ filter: 'brightness(0.5)' }}
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity z-10">
                <Play size={32} className="text-main" />
              </div>
              <span className="absolute bottom-4 left-4 label-caps text-main z-10">{item.title}</span>
              <div className="absolute inset-0 group-hover:shadow-[inset_0_0_40px_rgba(232,85,122,0.15)] transition-shadow duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Music;
