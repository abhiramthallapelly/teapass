import React, { useRef, useState } from 'react';

export const MagneticButton = ({
  children,
  className = '',
  strength = 0.28,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hovered && !disabled ? 1.02 : 1})`,
        transition: hovered ? 'transform 120ms ease-out' : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
