import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const over = () => setHovering(true);
    const out = () => setHovering(false);
    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);

    const interactives = document.querySelectorAll('a, button, input, textarea, select, [role="button"]');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', over);
      el.addEventListener('mouseleave', out);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', over);
        el.removeEventListener('mouseleave', out);
      });
    };
  }, []);

  // Re-bind on DOM changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const interactives = document.querySelectorAll('a, button, input, textarea, select, [role="button"]');
      interactives.forEach(el => {
        el.addEventListener('mouseenter', () => setHovering(true));
        el.addEventListener('mouseleave', () => setHovering(false));
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <div
      className="pointer-events-none fixed z-[9999] mix-blend-difference transition-transform duration-150 ease-out"
      style={{
        left: pos.x,
        top: pos.y,
        opacity: visible ? 1 : 0,
        transform: `translate(-50%, -50%) scale(${hovering ? 2.5 : 1})`,
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: hovering ? 40 : 12,
          height: hovering ? 40 : 12,
          border: `1.5px solid var(--accent-gold)`,
          background: hovering ? 'rgba(201, 168, 76, 0.1)' : 'transparent',
          transition: 'all 0.2s ease',
        }}
      />
    </div>
  );
};

export default CustomCursor;
