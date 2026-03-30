// src/components/FallingPetals.jsx
import React, { useMemo } from 'react';

const PETAL_COLORS = [
  'rgba(212,175,106,0.55)',
  'rgba(232,201,122,0.45)',
  'rgba(245,230,190,0.4)',
  'rgba(255,220,160,0.35)',
  'rgba(200,150,80,0.3)',
  'rgba(255,255,220,0.25)',
];

export default function FallingPetals({ count = 18 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    color: PETAL_COLORS[i % PETAL_COLORS.length],
    left: `${(i * 5.7 + Math.sin(i) * 12) % 100}%`,
    size: 7 + (i % 5) * 2,
    duration: 9 + (i % 7) * 1.5,
    delay: -(i * 0.9),
    rotate: i % 2 === 0 ? '0 60% 0 60%' : '60% 0 60% 0',
  })), [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {petals.map(p => (
        <div
          key={p.id}
          className="petal absolute"
          style={{
            left: p.left,
            top: '-20px',
            width: p.size,
            height: p.size * 1.4,
            background: p.color,
            borderRadius: p.rotate,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: `inset 0 0 ${p.size/2}px rgba(255,255,255,0.15)`,
          }}
        />
      ))}
    </div>
  );
}
