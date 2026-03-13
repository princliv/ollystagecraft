import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  { name: 'ESSE LOGO TEE', desc: 'Black oversized tee', price: 45, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80' },
  { name: 'NIGHT HOODIE', desc: 'Charcoal zip hoodie', price: 89, img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80' },
  { name: 'VINYL TOTE', desc: 'Black canvas tote', price: 32, img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80' },
  { name: 'ESSE CAP', desc: 'Structured black cap', price: 38, img: 'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=400&q=80' },
  { name: 'TOUR JACKET', desc: 'Limited bomber', price: 195, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80' },
  { name: 'ESSE VINYL 001', desc: 'Limited vinyl record', price: 28, img: 'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=400&q=80' },
];

const FILTERS = ['ALL', 'APPAREL', 'ACCESSORIES', 'VINYL'];

const Merch = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('ALL');

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.merch-card');
    if (cards) {
      gsap.from(cards, {
        scrollTrigger: { trigger: sectionRef.current?.querySelector('.merch-grid'), start: 'top 75%', once: true },
        rotateX: 15, opacity: 0, y: 40, stagger: 0.1, duration: 0.8,
        transformOrigin: 'top center',
      });
    }
  }, []);

  return (
    <section id="merch" ref={sectionRef} className="bg-base py-24 md:py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="label-caps text-gold block mb-6">004 — MERCH</span>
          <h2 className="font-display">
            <span className="block text-5xl md:text-7xl font-bold text-main">Wear The</span>
            <span className="block text-5xl md:text-7xl text-outline">Culture</span>
          </h2>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-6 md:gap-8 mb-12">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="label-caps transition-colors duration-300 pb-1"
              style={{
                color: activeFilter === f ? 'var(--accent-gold)' : 'var(--text-muted)',
                borderBottom: activeFilter === f ? '1px solid var(--accent-gold)' : '1px solid transparent',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="merch-grid grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {PRODUCTS.map((product, i) => (
            <div
              key={i}
              className="merch-card glass group overflow-hidden"
              style={{ borderRadius: '4px', borderColor: 'rgba(201, 168, 76, 0.1)' }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                  style={{ filter: 'brightness(0.6) saturate(0.8)' }}
                  loading="lazy"
                />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-display text-lg text-main">{product.name}</h3>
                <p className="font-body text-sm text-gold mt-1">€{product.price}</p>
                <button
                  className="w-full mt-4 py-3 label-caps text-gold border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  style={{ borderRadius: '4px', background: 'var(--bg-primary)' }}
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Merch;
