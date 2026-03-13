import { useRef, useState } from 'react';
import gsap from 'gsap';

const EVENT_TYPES = ['DJ Set', 'Live Act', 'Festival', 'Private', 'Brand Partnership', 'Media'];
const BUDGETS = ['Under €1K', '€1K–€3K', '€3K–€10K', '€10K+'];

const TEAM = [
  { name: 'Marco Vitali', role: 'TOUR MANAGER', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
  { name: 'Luca Ferri', role: 'SOUND ENGINEER', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
  { name: 'Sofia Rossi', role: 'CREATIVE DIRECTOR', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80' },
  { name: 'Elena Conti', role: 'SOCIAL MEDIA', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80' },
];

const Booking = () => {
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formRef.current) {
      gsap.to(formRef.current, {
        opacity: 0, x: -40, duration: 0.5, ease: 'power2.in',
        onComplete: () => setSubmitted(true),
      });
    }
  };

  const inputClass = "w-full bg-transparent border-b border-muted/30 py-3 font-body text-sm text-main placeholder:text-dim focus:outline-none focus:border-primary transition-colors";

  return (
    <section id="booking" className="bg-base-secondary py-24 md:py-32 px-8 md:px-16 relative overflow-hidden">
      {/* OE monogram */}
      <span className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 font-display text-[300px] md:text-[400px] font-bold text-gold pointer-events-none select-none" style={{ opacity: 0.03 }}>
        OE
      </span>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left — Form */}
          <div>
            <span className="label-caps text-gold block mb-6">005 — BOOKING &amp; ENQUIRIES</span>
            <h2 className="font-display mb-10">
              <span className="block text-4xl md:text-5xl italic text-dim">Let's</span>
              <span className="block text-5xl md:text-6xl font-bold text-gold">Create Something</span>
              <span className="block text-4xl md:text-5xl text-outline">Together</span>
            </h2>

            {!submitted ? (
              <div ref={formRef}>
                <form
                  onSubmit={handleSubmit}
                  className="glass space-y-6 p-6 md:p-8"
                  style={{ borderRadius: '4px', borderColor: 'rgba(201, 168, 76, 0.15)', background: 'rgba(255,255,255,0.03)' }}
                >
                  <input type="text" placeholder="Name" className={inputClass} required />
                  <input type="email" placeholder="Email" className={inputClass} required />
                  <select className={`${inputClass} appearance-none`} required defaultValue="">
                    <option value="" disabled className="bg-secondary">Event Type</option>
                    {EVENT_TYPES.map(t => <option key={t} value={t} className="bg-secondary">{t}</option>)}
                  </select>
                  <input type="date" className={inputClass} required />
                  <input type="text" placeholder="Venue / Location" className={inputClass} />
                  <select className={`${inputClass} appearance-none`} defaultValue="">
                    <option value="" disabled className="bg-secondary">Budget Range</option>
                    {BUDGETS.map(b => <option key={b} value={b} className="bg-secondary">{b}</option>)}
                  </select>
                  <textarea placeholder="Message" rows={4} className={`${inputClass} resize-none`} />
                  <button type="submit" className="btn-gold-fill w-full">
                    SEND ENQUIRY
                  </button>
                </form>
              </div>
            ) : (
              <div className="glass p-12 flex flex-col items-center justify-center text-center" style={{ borderRadius: '4px' }}>
                <div className="w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center mb-6">
                  <span className="text-gold text-2xl">✓</span>
                </div>
                <h3 className="font-display text-2xl text-gold">Thank You</h3>
                <p className="font-body text-sm text-dim mt-2">We'll get back to you within 48 hours.</p>
              </div>
            )}
          </div>

          {/* Right — Info */}
          <div className="flex flex-col justify-center space-y-10">
            <div>
              <span className="font-display text-sm italic text-gold">BOOKING</span>
              <p className="font-body text-base text-main mt-2">booking@ollyesse.com</p>
              <p className="font-body text-sm text-dim mt-1">+39 02 XXXX XXXX</p>
            </div>
            <div>
              <span className="font-display text-sm italic text-gold">PRESS &amp; MEDIA</span>
              <p className="font-body text-base text-main mt-2">press@ollyesse.com</p>
            </div>
            <div>
              <span className="font-display text-sm italic text-gold">MANAGEMENT</span>
              <p className="font-body text-sm text-dim mt-2">YourAgency, Milan</p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mt-24">
          <div className="gold-line mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <div key={i} className="text-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full aspect-square object-cover mb-4"
                  style={{ borderRadius: '4px', filter: 'brightness(0.6) saturate(0.8)' }}
                  loading="lazy"
                />
                <h3 className="font-display text-lg text-main">{member.name}</h3>
                <span className="label-caps text-dim">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
