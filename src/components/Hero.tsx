import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ParticleField from './ParticleField';
import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';
import hero3 from '@/assets/hero-3.jpg';
import hero4 from '@/assets/hero-4.jpg';
import hero5 from '@/assets/hero-5.jpg';

const SLIDES = [hero1, hero2, hero3, hero4, hero5];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef1 = useRef<HTMLSpanElement>(null);
  const nameRef2 = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    if (nameRef1.current) tl.from(nameRef1.current, { y: 80, opacity: 0, duration: 1, ease: 'expo.out' });
    if (nameRef2.current) tl.from(nameRef2.current, { y: 80, opacity: 0, duration: 1, ease: 'expo.out' }, 0.45);
    if (taglineRef.current) tl.from(taglineRef.current, { opacity: 0, duration: 0.8 }, 0.7);
    if (ctaRef.current) tl.from(ctaRef.current, { opacity: 0, scale: 0.95, duration: 0.6 }, 0.9);
  }, []);

  const scrollToBooking = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden bg-base">
      <div className="hidden md:block">
        <ParticleField />
      </div>

      {SLIDES.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 z-[1] transition-opacity duration-1000"
          style={{ opacity: currentSlide === i ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 kenburns"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.35)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, transparent 50%, #050507 100%)' }}
          />
        </div>
      ))}

      <div className="absolute bottom-0 left-0 z-[2] p-8 md:p-16 pb-16 md:pb-20">
        <span className="label-wide text-gold block mb-4">ITALIAN DJ &amp; PRODUCER</span>
        <h1 className="font-display leading-[0.85]">
          <span ref={nameRef1} className="block text-7xl md:text-[180px] font-bold text-main">
            OLLY
          </span>
          <span ref={nameRef2} className="block text-7xl md:text-[180px] font-bold text-outline">
            ESSE
          </span>
        </h1>
        <div ref={taglineRef} className="mt-4 md:mt-6">
          <p className="font-body text-sm text-dim italic">Milano · Ibiza · Berlin</p>
        </div>
        <button
          ref={ctaRef}
          onClick={scrollToBooking}
          className="btn-ghost-gold mt-6 md:mt-8"
        >
          BOOK NOW
        </button>
      </div>

      <div className="absolute bottom-16 right-8 md:right-16 z-[2] flex flex-col gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: currentSlide === i ? 'var(--accent-gold)' : 'rgba(255,255,255,0.2)',
              transform: currentSlide === i ? 'scale(1.4)' : 'scale(1)',
            }}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
