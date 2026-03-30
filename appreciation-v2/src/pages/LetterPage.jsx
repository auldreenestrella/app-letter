// src/pages/LetterPage.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { TEACHERS } from '../data/teachers';
import { LETTERS }  from '../data/letters';
import FallingPetals from '../components/FallingPetals';
import ReplyModal from '../components/ReplyModal';

/* ── Typewriter paragraph ──
   FIX: Parent owns `completedParas` (an array of fully-typed strings).
   This component is only mounted for the ONE currently-active paragraph.
   When it finishes it calls onDone(fullText) so the parent saves the text
   permanently and unmounts this component. Previously-finished paragraphs
   are rendered as plain static <p> tags by the parent — they never reset.
── */
function TypeParagraph({ text, onDone, style }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone]           = useState(false);
  const idx = useRef(0);
  const tim = useRef(null);

  useEffect(() => {
    idx.current = 0;
    setDisplayed('');
    setDone(false);
    const tick = () => {
      if (idx.current <= text.length) {
        setDisplayed(text.slice(0, idx.current));
        if (idx.current === text.length) setDone(true);
        idx.current++;
        tim.current = setTimeout(tick, 13);
      }
    };
    tick();
    return () => clearTimeout(tim.current);
  }, [text]);

  useEffect(() => { if (done && onDone) onDone(text); }, [done]);

  return (
    <p style={{ ...style, opacity: 1 }}>
      {displayed}
      {!done && (
        <span style={{
          display: 'inline-block', width: 1.5, height: '1em',
          background: '#B8860B', marginLeft: 1, verticalAlign: 'text-bottom',
          animation: 'cursorBlink 0.8s step-end infinite',
        }} />
      )}
    </p>
  );
}

/* ── Wax Seal with burst ── */
function WaxSeal({ teacher }) {
  const [burst, setBurst]     = useState(false);
  const [popped, setPopped]   = useState(false);
  const [particles, setParticles] = useState([]);

  const handleClick = () => {
    if (popped) return;
    setPopped(true);
    setBurst(true);
    setParticles(Array.from({ length: 16 }, (_, i) => ({
      id: i,
      angle: (360 / 16) * i,
      dist: 40 + Math.random() * 50,
      size: 3 + Math.random() * 4,
      color: Math.random() > 0.5 ? '#D4AF6A' : '#F5E6BE',
    })));
    setTimeout(() => { setBurst(false); setParticles([]); }, 800);
  };

  const rc = teacher.sealColor;

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
      className="wax-seal-anim">

      {/* Particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute', top: '50%', left: '50%',
          width: p.size, height: p.size, borderRadius: '50%',
          background: p.color, boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          '--tx': `${Math.cos(p.angle * Math.PI / 180) * p.dist}px`,
          '--ty': `${Math.sin(p.angle * Math.PI / 180) * p.dist}px`,
          animation: 'sealParticle 0.8s ease-out forwards',
          pointerEvents: 'none',
        }} />
      ))}

      {/* The seal */}
      <div onClick={handleClick} title={popped ? '' : 'Click to celebrate!'} style={{
  width: 82, height: 82, borderRadius: '50%', cursor: popped ? 'default' : 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transform: burst ? 'scale(1.25) rotate(-15deg)' : 'scale(1) rotate(0)',
  transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
  position: 'relative', zIndex: 1, flexShrink: 0,
}}>
  {/* Logo replaces the colored circle completely */}
  <img
    src="/nds-logo.png"
    alt="NDS Logo"
    style={{
      width: 82, height: 82,
      borderRadius: '50%',
      objectFit: 'cover',
      objectPosition: 'center',
      position: 'relative', zIndex: 1,
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    }}
  />

  {!popped && (
    <div style={{
      position: 'absolute', bottom: -4, right: -4,
      width: 18, height: 18, borderRadius: '50%',
      background: 'rgba(212,175,106,0.9)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 8, color: '#060606',
      boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
      animation: 'tapHint 2s ease-in-out infinite',
    }}>✦</div>
  )}
</div>
    </div>
  );
}

/* ── Ribbon Banner ── */
function RibbonBanner({ teacher }) {
  return (
    <div style={{
      position: 'absolute', top: 20, right: -8, zIndex: 10,
      overflow: 'hidden', width: 120, height: 120, pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute', top: 22, right: -30,
        width: 130, textAlign: 'center',
        background: `linear-gradient(135deg, ${teacher.sealColor.from}, ${teacher.sealColor.mid})`,
        color: 'white', padding: '5px 0',
        fontFamily: "'Jost',sans-serif", fontSize: 9,
        fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase',
        transform: 'rotate(45deg)',
        boxShadow: `0 3px 10px rgba(0,0,0,0.35)`,
      }}>
        {teacher.subject}
      </div>
    </div>
  );
}

/* ── Ornamental divider ── */
function OrnaDivider({ color = '#B8860B' }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, margin:'22px 0' }}>
      <div style={{ flex:1, height:1, background:`linear-gradient(to right, transparent, ${color}55)` }} />
      <svg width="22" height="11" viewBox="0 0 22 11">
        <polygon points="11,0 22,5.5 11,11 0,5.5" fill={color} opacity="0.45"/>
        <circle cx="11" cy="5.5" r="2.2" fill={color} opacity="0.65"/>
      </svg>
      <div style={{ flex:1, height:1, background:`linear-gradient(to left, transparent, ${color}55)` }} />
    </div>
  );
}

/* ── Corner brackets ── */
function CornerBrackets({ color }) {
  const c = `${color}55`, c2 = `${color}22`;
  const corners = [
    { pos: { top:16, left:16 },   d: 'M2 22 L2 2 L22 2',   d2: 'M7 22 L7 7 L22 7' },
    { pos: { top:16, right:16 },  d: 'M42 22 L42 2 L22 2',  d2: 'M37 22 L37 7 L22 7' },
    { pos: { bottom:16, left:16 },d: 'M2 22 L2 42 L22 42',  d2: 'M7 22 L7 37 L22 37' },
    { pos: { bottom:16, right:16 },d:'M42 22 L42 42 L22 42', d2:'M37 22 L37 37 L22 37' },
  ];
  return corners.map((corner, i) => (
    <svg key={i} style={{ position:'absolute', ...corner.pos, pointerEvents:'none' }} width="44" height="44" viewBox="0 0 44 44" fill="none">
      <path d={corner.d}  stroke={c}  strokeWidth="1.5"/>
      <path d={corner.d2} stroke={c2} strokeWidth="0.75"/>
    </svg>
  ));
}

/* ── Scroll rod ── */
function ScrollRod() {
  return (
    <div style={{ position:'relative', zIndex:10, margin:'0 -2px' }}>
      <div style={{
        height: 28, borderRadius: 14,
        background: 'linear-gradient(to right,#4A3000,#C9973D,#F5E6BE,#E8C97A,#F5E6BE,#C9973D,#8B6914,#C9973D,#4A3000)',
        boxShadow: '0 4px 22px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.35)',
        position: 'relative',
      }}>
        {/* End caps */}
        {[-6, null].map((left, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', transform: 'translateY(-50%)',
            [i === 0 ? 'left' : 'right']: -6,
            width: 22, height: 38, borderRadius: 11,
            background: 'linear-gradient(to right,#3A2200,#C9973D,#3A2200)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
          }} />
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   MAIN LETTER PAGE
════════════════════════════════════════════════════ */
export default function LetterPage() {
  const { teacherId } = useParams();
  const location      = useLocation();
  const navigate      = useNavigate();

  const teacher = TEACHERS.find(t => t.id === teacherId) || location.state?.teacher;
  const letter  = LETTERS[teacherId];
  const rc      = teacher?.sealColor;

  /* Parallax state */
  const scrollRef   = useRef(null);
  const mousePos    = useRef({ x: 0, y: 0 });
  const parallaxRef = useRef(null);

  /* Scroll & typewriter state
     FIX: On refresh, sessionStorage tells us this letter was already seen.
     We skip the typewriter and instantly show all paragraphs as static text. */
  const sessionKey = `letter-seen-${teacherId}`;
  const alreadySeen = typeof window !== 'undefined' && !!sessionStorage.getItem(sessionKey);

  // If already seen: start fully revealed. Otherwise start hidden and animate.
  const [scrollPhase, setScrollPhase]     = useState(alreadySeen ? 'revealed' : 'hidden');
  const [showContent, setShowContent]     = useState(alreadySeen);
  const [activeParaIdx, setActiveParaIdx] = useState(alreadySeen ? (letter?.body.length ?? 0) : -1);

  // If already seen: pre-fill completedParas with all paragraph texts so nothing vanishes
  const [completedParas, setCompletedParas] = useState(() => {
    if (alreadySeen && letter) {
      return Object.fromEntries(letter.body.map((text, i) => [i, text]));
    }
    return {};
  });

  /* Mouse parallax */
  useEffect(() => {
    const handleMouse = (e) => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      mousePos.current = { x: (e.clientX - cx) / cx, y: (e.clientY - cy) / cy };
    };
    window.addEventListener('mousemove', handleMouse);

    let rafId;
    const animate = () => {
      if (parallaxRef.current) {
        const mx = mousePos.current.x;
        const my = mousePos.current.y;
        const rx = my * -5;
        const ry = mx *  5;
        parallaxRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener('mousemove', handleMouse); cancelAnimationFrame(rafId); };
  }, []);

  /* Scroll unroll sequence — only runs on FIRST visit, not on refresh */
  useEffect(() => {
    if (!teacher || !letter || alreadySeen) return;
    const t1 = setTimeout(() => setScrollPhase('unrolling'), 300);
    const t2 = setTimeout(() => setScrollPhase('revealed'),  1500);
    const t3 = setTimeout(() => { setShowContent(true); setActiveParaIdx(0); }, 2000);
    return () => [t1,t2,t3].forEach(clearTimeout);
  }, [teacher, letter]);

  /* Called by TypeParagraph when it finishes typing one paragraph.
     Saves the completed text into completedParas, then starts the next. */
  const handleParaDone = useCallback((paraIdx, fullText) => {
    setCompletedParas(prev => ({ ...prev, [paraIdx]: fullText }));
    if (paraIdx + 1 < letter.body.length) {
      setTimeout(() => setActiveParaIdx(paraIdx + 1), 200);
    } else {
      // All done — mark as seen in sessionStorage so refresh shows it instantly
      sessionStorage.setItem(sessionKey, '1');
      setActiveParaIdx(letter.body.length);
    }
  }, [letter, sessionKey]);

  if (!teacher || !letter) {
    return (
      <div style={{ minHeight:'100vh', background:'#060606', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ textAlign:'center' }}>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", color:'rgba(249,244,235,0.5)', marginBottom:16 }}>Letter not found.</p>
          <button onClick={() => navigate('/')} style={{ fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.2em', color:'rgba(212,175,106,0.6)', background:'none', border:'1px solid rgba(212,175,106,0.3)', padding:'10px 28px', cursor:'pointer' }}>Return</button>
        </div>
      </div>
    );
  }

  const allDone = activeParaIdx >= letter.body.length && Object.keys(completedParas).length >= letter.body.length;
  const [showReply, setShowReply] = useState(false);

  return (
    <div style={{ minHeight:'100vh', background:'#060606', position:'relative', overflowX:'hidden' }}>

      <style>{`
        @keyframes cursorBlink   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes sealParticle  { 0%{transform:translate(-50%,-50%);opacity:1} 100%{transform:translate(calc(-50% + var(--tx)),calc(-50% + var(--ty)));opacity:0;width:1px;height:1px} }
        @keyframes tapHint       { 0%,100%{transform:scale(1)} 50%{transform:scale(1.25)} }
        @keyframes waxSealDrop   { 0%{transform:scale(0) rotate(-200deg);opacity:0} 70%{transform:scale(1.12) rotate(10deg);opacity:1} 100%{transform:scale(1) rotate(0);opacity:1} }
        @keyframes fadeSlideUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmerSweep  { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes petalFall     { 0%{transform:translateY(-60px) rotate(0deg);opacity:0} 10%{opacity:0.7} 90%{opacity:0.5} 100%{transform:translateY(110vh) translateX(80px) rotate(720deg);opacity:0} }
        .wax-seal-anim { animation: waxSealDrop 0.9s cubic-bezier(0.34,1.56,0.64,1) 0.4s both; }
      `}</style>

      <div className="grain" />
      <FallingPetals count={18} />
      {showReply && <ReplyModal teacher={teacher} onClose={() => setShowReply(false)} />}

      {/* Ambient colour glow */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `radial-gradient(ellipse at 50% 40%, ${rc.from}10 0%, transparent 65%)`,
      }} />

      {/* Top bar */}
      <div style={{ position:'fixed', top:0, left:0, right:0, zIndex:20, pointerEvents:'none' }}>
        <div style={{ height:1.5, background:`linear-gradient(90deg,transparent,${rc.mid}80,transparent)` }} />
      </div>

      {/* Nav */}
      <nav className="no-print" style={{
        position:'relative', zIndex:20, display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'14px 28px', borderBottom:'1px solid rgba(212,175,106,0.08)',
      }}>
        <button onClick={() => navigate('/')} style={{
          display:'flex', alignItems:'center', gap:7,
          fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.25em', textTransform:'uppercase',
          color:'rgba(249,244,235,0.3)', background:'none', border:'none', cursor:'pointer',
          transition:'color 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.color='rgba(212,175,106,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color='rgba(249,244,235,0.3)'}
        >← Return</button>

        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:rc.mid }} />
          <span style={{ fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.25em', textTransform:'uppercase', color:'rgba(249,244,235,0.28)' }}>
            {teacher.subjectFull}
          </span>
          <div style={{ width:6, height:6, borderRadius:'50%', background:rc.mid }} />
        </div>

        <button onClick={() => window.print()} style={{
          fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase',
          color:'rgba(249,244,235,0.28)', background:'none', border:'none', cursor:'pointer', transition:'color 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.color='rgba(212,175,106,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color='rgba(249,244,235,0.28)'}
        >Print</button>

        {/* Reply button - appears in nav after letter loads */}
        <button onClick={() => setShowReply(true)} style={{
          fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase',
          color: allDone ? 'rgba(212,175,106,0.7)' : 'rgba(249,244,235,0.18)',
          background:'none', border: allDone ? '1px solid rgba(212,175,106,0.35)' : '1px solid rgba(249,244,235,0.08)',
          padding:'7px 18px', cursor: allDone ? 'pointer' : 'default',
          transition:'all 0.4s ease', marginLeft:8,
          opacity: showContent ? 1 : 0,
        }}
          onMouseEnter={e => { if(allDone){ e.currentTarget.style.background='rgba(212,175,106,0.08)'; e.currentTarget.style.borderColor='rgba(212,175,106,0.6)'; }}}
          onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.borderColor= allDone ? 'rgba(212,175,106,0.35)' : 'rgba(249,244,235,0.08)'; }}
        >
          ✦ Reply
        </button>
      </nav>

      {/* ── MAIN SCROLL AREA ── */}
      <main style={{ display:'flex', justifyContent:'center', padding:'36px 16px 80px', position:'relative', zIndex:5 }}>
        <div style={{ width:'100%', maxWidth:680 }}>

          {/* Meta row */}
          <div style={{
            display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14,
            opacity: scrollPhase==='hidden' ? 0 : 1, transition:'opacity 0.8s ease 0.6s',
          }}>
            <span style={{ fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.3em', textTransform:'uppercase', color:'rgba(212,175,106,0.32)' }}>Letter of Appreciation</span>
            <span style={{ fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.2em', color:'rgba(249,244,235,0.22)' }}>{letter.date}</span>
          </div>

          {/* Parallax scroll wrapper */}
          <div ref={parallaxRef} style={{ transformStyle:'preserve-3d', transition:'transform 0.08s linear', willChange:'transform' }}>

            {/* Fade in wrapper */}
            <div style={{
              opacity: scrollPhase==='hidden' ? 0 : 1,
              transform: scrollPhase==='hidden' ? 'translateY(28px)' : 'translateY(0)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}>
              <ScrollRod />

              {/* ── Parchment body ── */}
              <div style={{
                position: 'relative',
                background: 'linear-gradient(135deg,#F8F3EA 0%,#EDE0C4 35%,#F2EAD6 65%,#E8D8B8 100%)',
                clipPath: scrollPhase==='unrolling' ? 'inset(50% 0 50% 0)' : 'inset(0% 0 0% 0)',
                transition: 'clip-path 1.15s cubic-bezier(0.16,1,0.3,1)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.65), 0 4px 20px rgba(0,0,0,0.4)',
                overflow: 'hidden',
              }}>

                {/* Parchment texture overlay */}
                <div style={{
                  position:'absolute', inset:0, pointerEvents:'none',
                  backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(139,100,20,0.07) 28px,rgba(139,100,20,0.07) 29px)',
                  zIndex:0,
                }} />

                {/* Corner brackets */}
                <CornerBrackets color="#B8860B" />

                {/* Left margin rule */}
                <div style={{
                  position:'absolute', top:0, bottom:0, left:60, width:1, pointerEvents:'none',
                  background:`linear-gradient(to bottom,transparent,${rc.from}28,${rc.from}28,transparent)`,
                  zIndex:1,
                }} />

                {/* Ribbon */}
                <RibbonBanner teacher={teacher} />

                {/* Content */}
                <div style={{ padding:'50px 56px 56px', position:'relative', zIndex:2 }}>

                  {/* Letterhead */}
                  <div style={{
                    display:'flex', justifyContent:'space-between', alignItems:'flex-start',
                    paddingBottom:20, marginBottom:22,
                    borderBottom:'1px solid rgba(184,134,11,0.22)',
                    opacity: showContent ? 1 : 0, transition:'opacity 0.7s ease',
                  }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{
                        width:38, height:38, borderRadius:'50%',
                        background:`radial-gradient(circle,${rc.from}28,transparent)`,
                        border:'1px solid rgba(184,134,11,0.32)',
                        display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                      }}>
                        <span style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:7, color:'#8B6914', fontWeight:700 }}>PCU</span>
                      </div>
                      <div>
                        <p style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:10.5, color:'#2D1A00', fontWeight:700, lineHeight:1.35, margin:0 }}>
                          Philippine Christian University
                        </p>
                        <p style={{ fontFamily:"'Jost',sans-serif", fontSize:8.5, color:'rgba(45,26,0,0.52)', letterSpacing:'0.1em', margin:0, lineHeight:1.4 }}>
                          Computer Programming · ICT
                        </p>
                      </div>
                    </div>
                    <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:13, color:'rgba(45,26,0,0.48)', fontStyle:'italic', flexShrink:0, marginLeft:12 }}>
                      {letter.date}
                    </p>
                  </div>

                  {/* Recipient + seal */}
                  <div style={{
                    display:'flex', alignItems:'center', gap:20, marginBottom:24,
                    opacity: showContent ? 1 : 0, transition:'opacity 0.7s ease 0.15s',
                  }}>
                    <WaxSeal teacher={teacher} />
                    <div style={{ flex:1 }}>
                      <p style={{ fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.3em', textTransform:'uppercase', color:'rgba(45,26,0,0.42)', marginBottom:7 }}>
                        Presented with Gratitude to
                      </p>
                      <h2 style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:19, color:'#140800', fontWeight:700, lineHeight:1.15, marginBottom:8 }}>
                        {teacher.salutation}
                      </h2>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <div style={{ height:2, width:30, borderRadius:1, background:rc.mid }} />
                        <p style={{ fontFamily:"'Jost',sans-serif", fontSize:8.5, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(45,26,0,0.48)' }}>
                          {teacher.subjectFull}
                        </p>
                      </div>
                    </div>
                  </div>

                  <OrnaDivider color="#B8860B" />

                  {/* Opening line */}
                  <p style={{
                    fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontStyle:'italic',
                    color:'#2A1600', marginBottom:20,
                    opacity: showContent ? 1 : 0,
                    transform: showContent ? 'translateY(0)' : 'translateY(12px)',
                    transition:'opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s',
                  }}>
                    {letter.opening}
                  </p>

                  {/* Paragraphs — finished ones render as static text, active one types itself */}
                  <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
                    {letter.body.map((para, i) => {
                      const paraStyle = {
                        fontFamily: "'EB Garamond',serif", fontSize:15.5,
                        lineHeight:1.88, color:'#2D1A00', textAlign:'justify', margin:0,
                      };
                      // Already finished: render static full text — will never vanish
                      if (completedParas[i] !== undefined) {
                        return <p key={i} style={paraStyle}>{completedParas[i]}</p>;
                      }
                      // Currently typing: mount the typewriter component
                      if (activeParaIdx === i) {
                        return (
                          <TypeParagraph
                            key={i}
                            text={para}
                            onDone={(fullText) => handleParaDone(i, fullText)}
                            style={paraStyle}
                          />
                        );
                      }
                      // Not yet reached: invisible placeholder to maintain layout
                      return <p key={i} style={{ ...paraStyle, opacity:0, minHeight:'1.88em' }}> </p>;
                    })}
                  </div>

                  <OrnaDivider color="#B8860B" />

                  {/* Closing + signature */}
                  <div style={{
                    opacity: allDone ? 1 : 0,
                    transform: allDone ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
                  }}>
                    <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontStyle:'italic', color:'#3D2B00', marginBottom:28 }}>
                      {letter.closing}
                    </p>
                    <div style={{ marginLeft:18 }}>
                      <div style={{ height:1, width:180, marginBottom:8, background:`linear-gradient(to right,${rc.mid}90,transparent)` }} />
                      <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:23, color:'#1A0A00', marginBottom:5, lineHeight:1.2 }}>
                        {letter.from}
                      </p>
                      <p style={{ fontFamily:"'Jost',sans-serif", fontSize:9.5, color:'rgba(61,43,0,0.48)', letterSpacing:'0.12em' }}>
                        Philippine Christian University · ICT - Student
                      </p>
                    </div>
                  </div>

                  {/* Bottom stamp watermark */}
                  <div style={{
                    position:'absolute', bottom:22, right:30,
                    opacity: allDone ? 0.1 : 0, transition:'opacity 0.8s ease 0.5s',
                  }}>
                    <div style={{
                      width:58, height:58, borderRadius:'50%',
                      border:`2px solid ${rc.from}`,
                      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                    }}>
                      <span style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:6, color:'#3D2B00', fontWeight:700, textAlign:'center', lineHeight:1.4 }}>ICT<br/>PCU</span>
                    </div>
                  </div>

                  {/* Bottom flourish */}
                  <div style={{ display:'flex', justifyContent:'center', marginTop:40, opacity: allDone ? 0.3 : 0, transition:'opacity 0.8s ease 0.6s' }}>
                    <svg width="170" height="22" viewBox="0 0 170 22">
                      <path d="M10 11 Q42 2 85 11 Q128 20 160 11" stroke="#B8860B" strokeWidth="0.9" fill="none"/>
                      <path d="M10 11 Q42 20 85 11 Q128 2 160 11" stroke="#B8860B" strokeWidth="0.5" fill="none" opacity="0.5"/>
                      <circle cx="85"  cy="11" r="3.5" fill="#B8860B" opacity="0.6"/>
                      <circle cx="42"  cy="8"  r="2"   fill="#B8860B" opacity="0.4"/>
                      <circle cx="128" cy="14" r="2"   fill="#B8860B" opacity="0.4"/>
                    </svg>
                  </div>

                </div>{/* /content */}
              </div>{/* /parchment */}

              <ScrollRod />
            </div>
          </div>{/* /parallax */}

          {/* Quote below */}
          <div style={{
            textAlign:'center', marginTop:26,
            opacity: allDone ? 1 : 0, transition:'opacity 0.8s ease 0.6s',
          }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:13, fontStyle:'italic', color:'rgba(249,244,235,0.18)', letterSpacing:'0.04em' }}>
              "Teaching is the greatest act of optimism."
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
