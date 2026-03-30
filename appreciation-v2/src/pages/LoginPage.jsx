// src/pages/LoginPage.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { resolveByCredential, resolveByEmail, isPCUEmail } from '../data/teachers';
import FallingPetals from '../components/FallingPetals';
import EnvelopeAnimation from '../components/EnvelopeAnimation';

/* ═══════════════════════════════════════════
   NODE NETWORK CANVAS  (deepest layer)
═══════════════════════════════════════════ */
function NodeNetwork() {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const nodesRef  = useRef([]);
  const N = 46, MAX_D = 165, SPD = 0.2;

  const init = useCallback((w, h) => {
    nodesRef.current = Array.from({ length: N }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * SPD, vy: (Math.random() - 0.5) * SPD,
      p: Math.random() * Math.PI * 2, ps: 0.012 + Math.random() * 0.018,
    }));
  }, []);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const resize = () => {
      cvs.width  = window.innerWidth;
      cvs.height = window.innerHeight;
      init(cvs.width, cvs.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const { width: W, height: H } = cvs;
      ctx.clearRect(0, 0, W, H);
      const ns = nodesRef.current;
      ns.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.p += n.ps;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const dx = ns[i].x - ns[j].x, dy = ns[i].y - ns[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_D) {
            const prox = 1 - d / MAX_D;
            const shim = (Math.sin(ns[i].p) + Math.sin(ns[j].p)) * 0.25 + 0.5;
            ctx.beginPath();
            ctx.moveTo(ns[i].x, ns[i].y);
            ctx.lineTo(ns[j].x, ns[j].y);
            ctx.strokeStyle = `rgba(212,175,106,${prox * 0.13 * shim})`;
            ctx.lineWidth   = prox * 0.75;
            ctx.stroke();
          }
        }
      }
      ns.forEach(n => {
        const g   = Math.sin(n.p) * 0.5 + 0.5;
        const alp = 0.18 + g * 0.35;
        const r   = 1.1 + g * 1.0;
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 6);
        grd.addColorStop(0, `rgba(212,175,106,${alp * 0.28})`);
        grd.addColorStop(1, `rgba(212,175,106,0)`);
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 6, 0, Math.PI * 2);
        ctx.fillStyle = grd; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,175,106,${alp})`; ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [init]);

  return (
    <canvas ref={canvasRef} style={{
      position: 'fixed', inset: 0, zIndex: 0,
      pointerEvents: 'none', display: 'block',
    }} />
  );
}

/* ═══════════════════════════════════════════
   ORBITING RINGS  (layer above network)
═══════════════════════════════════════════ */
const RINGS = [
  { r: 130, dur: 26,  rev: false, dots: 1, ds: 4.5, op: 0.22 },
  { r: 200, dur: 42,  rev: true,  dots: 2, ds: 3.5, op: 0.16 },
  { r: 280, dur: 62,  rev: false, dots: 3, ds: 2.5, op: 0.10 },
  { r: 370, dur: 84,  rev: true,  dots: 2, ds: 2.0, op: 0.065 },
  { r: 470, dur: 115, rev: false, dots: 4, ds: 1.5, op: 0.04 },
];

function OrbitingRings() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none', overflow: 'hidden',
    }}>
      {RINGS.map((ring, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: ring.r * 2, height: ring.r * 2,
          borderRadius: '50%',
          border: `1px solid rgba(212,175,106,${ring.op})`,
          animation: `orbitSpin ${ring.dur}s linear infinite ${ring.rev ? 'reverse' : ''}`,
        }}>
          {Array.from({ length: ring.dots }).map((_, d) => (
            <div key={d} style={{
              position: 'absolute',
              width: ring.ds, height: ring.ds,
              borderRadius: '50%',
              background: `rgba(212,175,106,${ring.op * 5})`,
              boxShadow: `0 0 ${ring.ds * 3}px rgba(212,175,106,${ring.op * 4})`,
              top: '50%', left: '50%',
              transformOrigin: `-${ring.r - ring.ds / 2}px 0`,
              transform: `rotate(${(360 / ring.dots) * d}deg) translateX(-${ring.r}px) translateY(-50%)`,
            }} />
          ))}
        </div>
      ))}
      {/* Centre glow */}
      <div style={{
        position: 'absolute', width: 10, height: 10, borderRadius: '50%',
        background: 'radial-gradient(circle, #F5E6BE, #B8860B)',
        boxShadow: '0 0 24px rgba(212,175,106,0.7)',
        animation: 'centerPulse 3.5s ease-in-out infinite',
      }} />
    </div>
  );
}

/* ═══════════════════════════════════════════
   CLICK-TO-REVEAL CORNER SEAL
═══════════════════════════════════════════ */
const QUOTES = [
  '"A teacher affects eternity; he can never tell where his influence stops."',
  '"The art of teaching is the art of assisting discovery."',
  '"Teaching is the greatest act of optimism."',
  '"In learning you will teach, and in teaching you will learn."',
  '"Education is not the filling of a pail, but the lighting of a fire."',
];

function CornerSeal() {
  const [open, setOpen]         = useState(false);
  const [quote, setQuote]       = useState(QUOTES[0]);
  const [rippleKey, setRippleKey] = useState(0);
  const [particles, setParticles] = useState([]);

  const handleClick = () => {
    if (!open) setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    setOpen(o => !o);
    setRippleKey(k => k + 1);
    setParticles(Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      angle: (360 / 12) * i + Math.random() * 15,
      dist:  30 + Math.random() * 35,
      size:  2 + Math.random() * 3,
      op:    0.6 + Math.random() * 0.4,
    })));
    setTimeout(() => setParticles([]), 700);
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, left: 24, zIndex: 10 }}>

      {/* Quote box */}
      <div style={{
        marginBottom: 10, maxWidth: 230,
        background: 'linear-gradient(145deg, rgba(16,10,3,0.97), rgba(8,5,1,0.97))',
        border: '1px solid rgba(212,175,106,0.28)',
        padding: '13px 16px',
        opacity: open ? 1 : 0,
        transform: open ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.94)',
        transition: 'all 0.45s cubic-bezier(0.34,1.56,0.64,1)',
        pointerEvents: open ? 'auto' : 'none',
        boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
      }}>
        <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,#D4AF6A,transparent)', marginBottom: 11 }} />
        <p style={{
          fontFamily: "'Cormorant Garamond',serif", fontSize: 12.5,
          fontStyle: 'italic', color: 'rgba(249,244,235,0.78)',
          lineHeight: 1.75, margin: 0,
        }}>
          {quote}
        </p>
        <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(212,175,106,0.35),transparent)', marginTop: 11 }} />
      </div>

      {/* Seal + effects */}
      <div style={{ position: 'relative', display: 'inline-block' }}>

        {/* Ripple */}
        <div key={rippleKey} style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          borderRadius: '50%',
          border: '1.5px solid rgba(212,175,106,0.7)',
          animation: 'sealRippleAnim 1.1s ease-out forwards',
          pointerEvents: 'none', width: 56, height: 56,
        }} />

        {/* Particles */}
        {particles.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: p.size, height: p.size,
            borderRadius: '50%',
            background: `rgba(212,175,106,${p.op})`,
            boxShadow: `0 0 ${p.size * 2}px rgba(212,175,106,0.5)`,
            transform: 'translate(-50%,-50%)',
            animation: `particleBurst 0.65s ease-out forwards`,
            '--tx': `${Math.cos(p.angle * Math.PI/180) * p.dist}px`,
            '--ty': `${Math.sin(p.angle * Math.PI/180) * p.dist}px`,
            pointerEvents: 'none',
          }} />
        ))}

        {/* Permanent pulse ring */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 56, height: 56, borderRadius: '50%',
          border: '1px solid rgba(212,175,106,0.25)',
          animation: 'gentlePulse 2.8s ease-out infinite',
          pointerEvents: 'none',
        }} />

        {/* The seal */}
        <div onClick={handleClick} style={{
          width: 56, height: 56, borderRadius: '50%', cursor: 'pointer',
          background: 'radial-gradient(circle at 32% 28%, #F5E6BE, #D4AF6A, #9A6F0A, #5A3E06)',
          boxShadow: open
            ? '0 0 0 3px rgba(212,175,106,0.55), 0 0 36px rgba(212,175,106,0.45), 0 10px 28px rgba(0,0,0,0.6)'
            : '0 0 0 2px rgba(212,175,106,0.22), 0 8px 22px rgba(0,0,0,0.55)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 1,
          transform: open ? 'scale(1.1) rotate(-8deg)' : 'scale(1) rotate(0deg)',
          transition: 'all 0.45s cubic-bezier(0.34,1.56,0.64,1)',
          position: 'relative', zIndex: 2,
          animation: 'sealBob 5.5s ease-in-out infinite',
        }}>
          <div style={{ position:'absolute', inset:5, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.18)' }} />
          <div style={{ position:'absolute', inset:10, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.09)' }} />
          <span style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:8.5, color:'rgba(6,6,6,0.88)', fontWeight:700, zIndex:1 }}>PCU</span>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:7, color:'rgba(6,6,6,0.55)', zIndex:1, letterSpacing:'0.1em' }}>✦ ICT ✦</span>
        </div>
      </div>

      {/* Hint */}
      <p style={{
        fontFamily: "'Jost',sans-serif", fontSize: 8,
        letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'rgba(212,175,106,0.28)', marginTop: 7, marginLeft: 2,
        opacity: open ? 0 : 1, transition: 'opacity 0.3s',
      }}>
        tap seal
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN LOGIN PAGE
═══════════════════════════════════════════ */
export default function LoginPage() {
  const navigate = useNavigate();
  const [tab, setTab]               = useState('teacher');
  const [mounted, setMounted]       = useState(false);
  const [cred, setCred]             = useState('');
  const [credErr, setCredErr]       = useState('');
  const [email, setEmail]           = useState('');
  const [pass, setPass]             = useState('');
  const [emailErr, setEmailErr]     = useState('');
  const [loading, setLoading]       = useState(false);
  const [showEnv, setShowEnv]       = useState(false);
  const [envTeacher, setEnvTeacher] = useState(null);
  const [pendingNav, setPendingNav] = useState(null);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  const triggerEnvelope = (teacher, navState) => {
    setEnvTeacher(teacher); setPendingNav({ id: teacher.id, state: navState }); setShowEnv(true);
  };
  const onEnvComplete = () => navigate(`/letter/${pendingNav.id}`, { state: pendingNav.state });

  const handleTeacher = (e) => {
    e.preventDefault(); setCredErr('');
    const teacher = resolveByCredential(cred);
    if (!teacher) { setCredErr('No match found. Check your name and subject code exactly.'); return; }
    triggerEnvelope(teacher, { teacher });
  };

  const handlePCU = async (e) => {
    e.preventDefault(); setEmailErr('');
    if (!isPCUEmail(email)) { setEmailErr('Only PCU email addresses (@pcu.edu.ph) are accepted.'); return; }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      const teacher = resolveByEmail(email);
      if (!teacher) { setEmailErr('No letter is associated with this PCU email address.'); setLoading(false); return; }
      triggerEnvelope(teacher, { teacher, pcuUser: email });
    } catch (err) {
      setEmailErr(err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password'
        ? 'Incorrect email or password. Please try again.'
        : 'Sign-in failed. Please check your credentials.');
    } finally { setLoading(false); }
  };

  const inputStyle = {
    width:'100%', background:'transparent', border:0,
    borderBottom:'1px solid rgba(212,175,106,0.25)',
    padding:'12px 4px', color:'#F9F4EB',
    fontFamily:"'Jost',sans-serif", fontSize:14, fontWeight:300,
    letterSpacing:'0.04em', outline:'none',
    transition:'border-color 0.3s, box-shadow 0.3s',
  };
  const handleFocus = e => { e.target.style.borderColor='rgba(212,175,106,0.72)'; e.target.style.boxShadow='0 2px 0 rgba(212,175,106,0.38)'; };
  const handleBlur  = e => { e.target.style.borderColor='rgba(212,175,106,0.25)'; e.target.style.boxShadow='none'; };

  const btnStyle = (disabled=false) => ({
    fontFamily:"'Jost',sans-serif", fontWeight:500,
    fontSize:10, letterSpacing:'0.28em', textTransform:'uppercase',
    color:'#060606', padding:'13px 52px', border:'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    background:'linear-gradient(135deg,#E8C97A 0%,#D4AF6A 45%,#B8860B 100%)',
    clipPath:'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)',
    opacity: disabled ? 0.7 : 1,
    transition:'all 0.3s ease',
  });

  return (
    <div style={{ minHeight:'100vh', background:'#060606', position:'relative', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>

      <style>{`
        @keyframes orbitSpin     { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes centerPulse   { 0%,100%{transform:scale(1);box-shadow:0 0 24px rgba(212,175,106,0.7)} 50%{transform:scale(1.5);box-shadow:0 0 42px rgba(212,175,106,1)} }
        @keyframes sealBob       { 0%,100%{transform:scale(1) rotate(0deg)} 50%{transform:scale(1.03) rotate(1deg)} }
        @keyframes sealRippleAnim{ 0%{width:56px;height:56px;opacity:0.8} 100%{width:180px;height:180px;opacity:0} }
        @keyframes gentlePulse   { 0%{width:56px;height:56px;opacity:0.4} 100%{width:130px;height:130px;opacity:0} }
        @keyframes particleBurst { 0%{transform:translate(-50%,-50%);opacity:1} 100%{transform:translate(calc(-50% + var(--tx)),calc(-50% + var(--ty)));opacity:0} }
        @keyframes shimmerSweep  { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes fadeSlideUp   { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes petalFall     { 0%{transform:translateY(-60px) translateX(0px) rotate(0deg);opacity:0} 10%{opacity:0.7} 90%{opacity:0.5} 100%{transform:translateY(110vh) translateX(80px) rotate(720deg);opacity:0} }
      `}</style>

      <NodeNetwork />
      <OrbitingRings />
      <div className="grain" />
      <FallingPetals count={14} />
      {showEnv && <EnvelopeAnimation teacherName={envTeacher?.salutation} onComplete={onEnvComplete} />}

      {/* Vignette */}
      <div style={{ position:'fixed', inset:0, zIndex:2, pointerEvents:'none', background:'radial-gradient(ellipse at 50% 50%, rgba(6,6,6,0.0) 0%, rgba(6,6,6,0.8) 100%)' }} />

      {/* Top shimmer bar */}
      <div style={{ position:'fixed', top:0, left:0, right:0, zIndex:3, pointerEvents:'none' }}>
        <div style={{ height:2, background:'linear-gradient(90deg,transparent,#C9973D,#F5E6BE,#E8C97A,#F5E6BE,#C9973D,transparent)' }} />
        <div style={{ height:50, background:'linear-gradient(to bottom,rgba(212,175,106,0.06),transparent)' }} />
      </div>
      <div style={{ position:'fixed', bottom:0, left:0, right:0, zIndex:3, pointerEvents:'none' }}>
        <div style={{ height:50, background:'linear-gradient(to top,rgba(212,175,106,0.04),transparent)' }} />
        <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.4),transparent)' }} />
      </div>

      {/* Side text */}
      {['left','right'].map(side => (
        <div key={side} style={{
          position:'fixed', [side]:16, top:'50%', zIndex:3, pointerEvents:'none',
          writingMode:'vertical-rl',
          transform: side==='left' ? 'translateY(-50%) rotate(180deg)' : 'translateY(-50%)',
          fontFamily:"'Cormorant Garamond',serif", color:'rgba(212,175,106,0.08)',
          fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase',
        }}>
          {side==='left' ? 'Appreciation · Gratitude · Honor' : 'PCU · ICT Department · 2024–2025'}
        </div>
      ))}

      <CornerSeal />

      {/* Main card */}
      <div style={{
        position:'relative', zIndex:5, width:'100%', maxWidth:364, margin:'0 16px',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(22px)',
        transition:'opacity 0.8s ease, transform 0.8s ease',
      }}>
        {/* Title */}
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ display:'flex', justifyContent:'center', marginBottom:18 }}>
            <svg width="110" height="36" viewBox="0 0 110 36" fill="none">
              <path d="M0 18 Q27 4 55 18 Q83 32 110 18"  stroke="rgba(212,175,106,0.5)"  strokeWidth="1"   fill="none"/>
              <path d="M0 18 Q27 30 55 18 Q83 6 110 18"  stroke="rgba(212,175,106,0.22)" strokeWidth="0.6" fill="none"/>
              <circle cx="55"  cy="18" r="4"   fill="rgba(212,175,106,0.6)"/>
              <circle cx="27"  cy="13" r="2.2" fill="rgba(212,175,106,0.35)"/>
              <circle cx="83"  cy="23" r="2.2" fill="rgba(212,175,106,0.35)"/>
              <circle cx="8"   cy="19" r="1.3" fill="rgba(212,175,106,0.2)"/>
              <circle cx="102" cy="17" r="1.3" fill="rgba(212,175,106,0.2)"/>
            </svg>
          </div>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.38em', color:'rgba(212,175,106,0.5)', textTransform:'uppercase', marginBottom:7 }}>
            A Letter of
          </p>
          <h1 style={{
            fontFamily:"'Cinzel Decorative',serif", fontSize:30, fontWeight:700, lineHeight:1.05, marginBottom:7,
            background:'linear-gradient(90deg,#B8860B 0%,#F5E6BE 25%,#D4AF6A 50%,#F5E6BE 75%,#B8860B 100%)',
            backgroundSize:'200% auto', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            backgroundClip:'text', animation:'shimmerSweep 4s linear infinite',
          }}>
            Appreciation
          </h1>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:15, fontStyle:'italic', color:'rgba(249,244,235,0.38)', letterSpacing:'0.06em' }}>
            PCU STUDENT · ICT CP
          </p>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, marginTop:14, opacity:0.3 }}>
            <div style={{ height:1, width:38, background:'linear-gradient(to right,transparent,#D4AF6A)' }}/>
            <svg width="8" height="8"><polygon points="4,0 8,4 4,8 0,4" fill="#D4AF6A"/></svg>
            <div style={{ height:1, width:22, background:'#D4AF6A' }}/>
            <svg width="7" height="7"><circle cx="3.5" cy="3.5" r="3" fill="#D4AF6A"/></svg>
            <div style={{ height:1, width:22, background:'#D4AF6A' }}/>
            <svg width="8" height="8"><polygon points="4,0 8,4 4,8 0,4" fill="#D4AF6A"/></svg>
            <div style={{ height:1, width:38, background:'linear-gradient(to left,transparent,#D4AF6A)' }}/>
          </div>
        </div>

        {/* Card */}
        <div style={{
          background:'linear-gradient(160deg,rgba(255,255,255,0.042) 0%,rgba(255,255,255,0.012) 100%)',
          border:'1px solid rgba(212,175,106,0.22)',
          backdropFilter:'blur(32px)', borderRadius:2,
          boxShadow:'0 48px 120px rgba(0,0,0,0.72), 0 0 0 1px rgba(212,175,106,0.08), 0 0 100px rgba(212,175,106,0.055)',
        }}>
          <div style={{ height:2, background:'linear-gradient(90deg,transparent,#C9973D,#E8C97A,#F5E6BE,#E8C97A,#C9973D,transparent)' }} />

          {/* Tabs */}
          <div style={{ display:'flex', borderBottom:'1px solid rgba(212,175,106,0.1)' }}>
            {[{key:'teacher',label:'Teacher Access'},{key:'pcu',label:'PCU Mail'}].map(t=>(
              <button key={t.key} onClick={()=>{ setTab(t.key); setCredErr(''); setEmailErr(''); }} style={{
                flex:1, padding:'14px 0', background: tab===t.key ? 'rgba(212,175,106,0.055)' : 'transparent',
                border:'none', borderBottom: tab===t.key ? '2px solid #D4AF6A' : '2px solid transparent',
                marginBottom:-1, cursor:'pointer',
                fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.3em', textTransform:'uppercase',
                color: tab===t.key ? '#D4AF6A' : 'rgba(249,244,235,0.3)',
                transition:'all 0.25s ease',
              }}>
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ padding:'28px 28px 24px' }}>

            {tab==='teacher' && (
              <form onSubmit={handleTeacher} style={{ animation:'fadeSlideUp 0.4s ease' }}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontSize:12, color:'rgba(249,244,235,0.35)', lineHeight:1.75, marginBottom:22 }}>
                  Enter your full name followed by a dash and your subject code.<br/>
                  <span style={{ color:'rgba(212,175,106,0.5)', fontStyle:'italic' }}>e.g. </span>
                  <span style={{ color:'rgba(212,175,106,0.82)', fontWeight:500 }}>Auldreen Villanueva - CP</span>
                </p>
                <label style={{ display:'block', fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.32em', textTransform:'uppercase', color:'rgba(212,175,106,0.45)', marginBottom:10 }}>
                  Name · Subject Code
                </label>
                <input type="text" value={cred} onChange={e=>{ setCred(e.target.value); setCredErr(''); }}
                  placeholder="Full Name - Subject" autoComplete="off" spellCheck={false}
                  style={inputStyle} onFocus={handleFocus} onBlur={handleBlur}
                />
                {credErr && <p style={{ marginTop:10, fontFamily:"'Jost',sans-serif", fontSize:11, color:'rgba(239,68,68,0.85)', lineHeight:1.6 }}>✦ {credErr}</p>}
                <div style={{ marginTop:24, display:'flex', justifyContent:'center' }}>
                  <button type="submit" style={btnStyle()}
                    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 40px rgba(212,175,106,0.42)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}
                  >Open My Letter</button>
                </div>
              </form>
            )}

            {tab==='pcu' && (
              <form onSubmit={handlePCU} style={{ animation:'fadeSlideUp 0.4s ease' }}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontSize:12, color:'rgba(249,244,235,0.35)', lineHeight:1.75, marginBottom:22 }}>
                  Sign in with your PCU institutional email to access your personal letter.<br/>
                  <span style={{ color:'rgba(212,175,106,0.5)', fontStyle:'italic' }}>Domain: </span>
                  <span style={{ color:'rgba(212,175,106,0.82)', fontWeight:500 }}>@pcu.edu.ph</span>
                </p>
                <label style={{ display:'block', fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.32em', textTransform:'uppercase', color:'rgba(212,175,106,0.45)', marginBottom:10 }}>
                  PCU Email Address
                </label>
                <input type="email" value={email} onChange={e=>{ setEmail(e.target.value); setEmailErr(''); }}
                  placeholder="yourname@pcu.edu.ph" autoComplete="email" style={{ ...inputStyle, marginBottom:20 }}
                  onFocus={handleFocus} onBlur={handleBlur}
                />
                <label style={{ display:'block', fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.32em', textTransform:'uppercase', color:'rgba(212,175,106,0.45)', marginBottom:10 }}>
                  Password
                </label>
                <input type="password" value={pass} onChange={e=>{ setPass(e.target.value); setEmailErr(''); }}
                  placeholder="••••••••" autoComplete="current-password" style={inputStyle}
                  onFocus={handleFocus} onBlur={handleBlur}
                />
                {emailErr && <p style={{ marginTop:10, fontFamily:"'Jost',sans-serif", fontSize:11, color:'rgba(239,68,68,0.85)', lineHeight:1.6 }}>✦ {emailErr}</p>}
                <div style={{ marginTop:24, display:'flex', justifyContent:'center' }}>
                  <button type="submit" style={btnStyle(loading)} disabled={loading}
                    onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 40px rgba(212,175,106,0.42)'; }}}
                    onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}
                  >{loading ? 'Signing In…' : 'Open My Letter'}</button>
                </div>
              </form>
            )}
          </div>

          {/* Footer */}
          <div style={{ borderTop:'1px solid rgba(212,175,106,0.08)', padding:'10px 28px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <span style={{ fontFamily:"'Jost',sans-serif", fontSize:9, color:'rgba(249,244,235,0.18)', letterSpacing:'0.22em', textTransform:'uppercase' }}>
              PCU · ICT · 2026
            </span>
            <div style={{ display:'flex', gap:5 }}>
              {[0.28,0.16,0.07].map((o,i)=><div key={i} style={{ width:5, height:5, borderRadius:'50%', background:`rgba(212,175,106,${o})` }}/>)}
            </div>
          </div>
          <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.4),transparent)' }} />
        </div>

        <p style={{ textAlign:'center', marginTop:18, fontFamily:"'Cormorant Garamond',serif", fontSize:12, fontStyle:'italic', color:'rgba(249,244,235,0.14)', letterSpacing:'0.04em' }}>
          This page is private. For invited teachers only.
        </p>
      </div>
    </div>
  );
}
