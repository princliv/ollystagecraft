import { Instagram, Youtube, Music } from 'lucide-react';
import { useState } from 'react';

const NAVIGATE = ['About', 'Music', 'Shows', 'Merch', 'Booking', 'Press Kit'];
const SOCIALS = [
  { icon: Instagram, handle: '@ollyesse', label: 'Instagram' },
  { icon: Music, handle: '@ollyesse', label: 'TikTok' },
  { icon: Music, handle: 'Olly Esse', label: 'SoundCloud' },
  { icon: Music, handle: 'Olly Esse', label: 'Spotify' },
  { icon: Youtube, handle: 'Olly Esse', label: 'YouTube' },
  { icon: Music, handle: 'Olly Esse', label: 'Mixcloud' },
];

const Footer = () => {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-base pt-16 pb-8 px-8 md:px-16" style={{ borderTop: '1px solid rgba(201, 168, 76, 0.15)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <span className="font-display text-2xl font-bold text-gold">OLLY ESSE</span>
            <p className="font-body text-xs text-dim mt-3">Milano · Ibiza · Berlin</p>
            <p className="font-body text-xs text-dim mt-1 italic">Moving dancefloors since 2015</p>
          </div>

          {/* Navigate */}
          <div>
            <span className="label-caps text-dim block mb-4">NAVIGATE</span>
            <div className="space-y-2">
              {NAVIGATE.map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '')}`}
                  className="block font-body text-xs text-dim hover:text-gold transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <span className="label-caps text-dim block mb-4">SOCIAL</span>
            <div className="space-y-2">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex items-center gap-2 font-body text-xs text-dim hover:text-gold transition-colors"
                >
                  <s.icon size={14} />
                  <span>{s.handle}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <span className="font-display text-base text-gold block mb-2">JOIN THE INNER CIRCLE</span>
            <p className="font-body text-xs text-dim mb-4">Get first access to shows, drops, and exclusive content.</p>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                className="flex-1 bg-transparent border border-primary/30 px-4 py-2 font-body text-xs text-main placeholder:text-dim focus:outline-none focus:border-primary"
                style={{ borderRadius: '4px 0 0 4px' }}
              />
              <button
                className="px-4 py-2 label-caps text-primary-foreground bg-primary hover:bg-primary/80 transition-colors"
                style={{ borderRadius: '0 4px 4px 0', fontSize: '10px' }}
              >
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="gold-line mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-2">
          <span className="font-body text-[10px] text-dim">
            © 2025 Olly Esse. All rights reserved.
          </span>
          <div className="flex gap-4">
            <a href="#" className="font-body text-[10px] text-dim hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="font-body text-[10px] text-dim hover:text-gold transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
