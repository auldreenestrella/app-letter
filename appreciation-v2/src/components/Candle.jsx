// src/components/Candle.jsx
import React from 'react';

export default function Candle({ className = '', glowSize = 300 }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Glow blob behind */}
      <div
        className="absolute candle-glow"
        style={{
          width: glowSize, height: glowSize,
          top: '50%', left: '50%',
          transform: 'translate(-50%, -60%)',
        }}
      />
      {/* Flame */}
      <div className="candle-flame" />
      {/* Wick */}
      <div style={{
        width: 2, height: 6,
        background: 'linear-gradient(to bottom, #333, #111)',
        marginTop: -2,
        borderRadius: 1,
      }} />
      {/* Body */}
      <div style={{
        width: 22, height: 70,
        background: 'linear-gradient(to right, #1A1209, #2C1E0F, #1A1209)',
        borderRadius: '2px 2px 3px 3px',
        boxShadow: 'inset 2px 0 4px rgba(255,255,255,0.05), inset -2px 0 4px rgba(0,0,0,0.3)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Wax drips */}
        <div style={{
          position:'absolute', top:0, left:'30%',
          width:5, height:18, borderRadius:'0 0 3px 3px',
          background:'rgba(212,175,106,0.15)',
        }} />
        <div style={{
          position:'absolute', top:0, right:'25%',
          width:4, height:12, borderRadius:'0 0 3px 3px',
          background:'rgba(212,175,106,0.1)',
        }} />
      </div>
      {/* Base plate */}
      <div style={{
        width: 34, height: 5,
        background: 'linear-gradient(to right, #2A1A08, #8B6914, #D4AF6A, #8B6914, #2A1A08)',
        borderRadius: '0 0 4px 4px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
      }} />
    </div>
  );
}
