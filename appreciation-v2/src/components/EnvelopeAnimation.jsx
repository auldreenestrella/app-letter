// src/components/EnvelopeAnimation.jsx
import React, { useState, useEffect } from 'react';

export default function EnvelopeAnimation({ teacherName, onComplete }) {
  const [phase, setPhase] = useState('idle'); 
  // phases: idle → glowing → flapOpen → sealCrack → letterRise → done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('glowing'),    100);
    const t2 = setTimeout(() => setPhase('flapOpen'),   800);
    const t3 = setTimeout(() => setPhase('sealCrack'), 1200);
    const t4 = setTimeout(() => setPhase('letterRise'), 1600);
    const t5 = setTimeout(() => { setPhase('done'); onComplete?.(); }, 2800);
    return () => [t1,t2,t3,t4,t5].forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink-900/95 backdrop-blur-sm">

      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none rounded-full transition-all duration-1000"
        style={{
          width: phase === 'glowing' || phase === 'flapOpen' ? 600 : 300,
          height: phase === 'glowing' || phase === 'flapOpen' ? 600 : 300,
          background: 'radial-gradient(circle, rgba(212,175,106,0.12) 0%, transparent 70%)',
          top:'50%', left:'50%', transform:'translate(-50%,-50%)',
          filter:'blur(40px)',
        }}
      />

      <div className="relative flex flex-col items-center gap-2">

        {/* Status text */}
        <p className="font-serif text-gold-400/70 text-sm tracking-widest uppercase mb-8 animate-fadeSlideUp">
          {phase === 'letterRise' || phase === 'done'
            ? `Opening letter for ${teacherName}…`
            : 'Verifying credentials…'}
        </p>

        <div className="envelope-wrapper">
          <div className="envelope-body" style={{
            boxShadow: phase === 'glowing'
              ? '0 30px 80px rgba(0,0,0,0.8), 0 0 80px rgba(212,175,106,0.2)'
              : '0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,175,106,0.15)',
            transition: 'box-shadow 0.6s ease',
          }}>
            <div className="envelope-liner" />

            {/* Flap */}
            <div className={`envelope-flap${phase === 'flapOpen' || phase === 'sealCrack' || phase === 'letterRise' || phase === 'done' ? ' open' : ''}`} />

            {/* V lines on envelope body */}
            <svg className="absolute inset-0 w-full h-full" style={{zIndex:2}}>
              <line x1="0" y1="100%" x2="50%" y2="55%" stroke="rgba(212,175,106,0.12)" strokeWidth="1"/>
              <line x1="100%" y1="100%" x2="50%" y2="55%" stroke="rgba(212,175,106,0.12)" strokeWidth="1"/>
              <line x1="0" y1="100%" x2="0" y2="50%" stroke="rgba(212,175,106,0.08)" strokeWidth="0.5"/>
              <line x1="100%" y1="100%" x2="100%" y2="50%" stroke="rgba(212,175,106,0.08)" strokeWidth="0.5"/>
            </svg>

            {/* Wax seal */}
            <div className={`envelope-seal${phase === 'sealCrack' || phase === 'letterRise' || phase === 'done' ? ' cracked' : ''}`}>
              PCU
            </div>

            {/* Letter peeking out */}
            <div className={`envelope-letter-peek${phase === 'letterRise' || phase === 'done' ? ' rising' : ''}`}>
              <div style={{
                padding:'8px 12px', fontSize:9, fontFamily:"'Cormorant Garamond', serif",
                color:'#8B6914', textAlign:'center', letterSpacing:'0.1em', opacity:0.7,
              }}>
                ✦ LETTER OF APPRECIATION ✦
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-8">
          {[0,1,2].map(i => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold-400/40 animate-pulseRing"
              style={{ animationDelay:`${i*0.3}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
