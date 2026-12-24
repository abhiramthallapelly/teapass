import React, { useEffect, useState } from 'react';

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;
    setEnabled(true);

    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const el = e.target;
      const interactive = el?.closest?.('a, button, [role="button"], input, select, textarea, .cursor-pointer');
      setActive(!!interactive);
    };

    const handleLeave = () => setVisible(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:block rounded-full border transition-all duration-150"
      style={{
        width: active ? 42 : 24,
        height: active ? 42 : 24,
        transform: `translate3d(${pos.x - (active ? 21 : 12)}px, ${pos.y - (active ? 21 : 12)}px, 0)`,
        borderColor: active ? 'rgba(214, 180, 106, 0.9)' : 'rgba(214, 180, 106, 0.55)',
        backgroundColor: active ? 'rgba(214, 180, 106, 0.12)' : 'transparent',
        boxShadow: active ? '0 0 24px rgba(214, 180, 106, 0.3)' : 'none',
        mixBlendMode: 'difference',
      }}
    />
  );
};
