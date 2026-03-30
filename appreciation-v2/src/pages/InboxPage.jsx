// src/pages/InboxPage.jsx
// ─────────────────────────────────────────────────────────
//  Visit /inbox to see all teacher replies stored in Firestore.
//  This page is not linked publicly — only you know the URL.
//  For extra security you can add a simple password check below.
// ─────────────────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';

// Optional: set a simple admin password to protect the inbox
// Set to '' (empty string) to disable the password gate
const ADMIN_PASSWORD = 'pcu-ict-admin';

function formatDate(ts) {
  if (!ts) return '—';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleString('en-PH', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

const SEAL_COLORS = {
  'micah-regaspi':     { mid:'#A855F7', from:'#7C3AED' },
  'jeanelle-relacion': { mid:'#10B981', from:'#065F46' },
  'charlene-bayot':    { mid:'#EF4444', from:'#991B1B' },
  'melisa-cabasi':     { mid:'#F59E0B', from:'#92400E' },
  'maureen-sylon':     { mid:'#3B82F6', from:'#1E3A8A' },
};

export default function InboxPage() {
  const [authed, setAuthed]   = useState(!ADMIN_PASSWORD);
  const [pwInput, setPwInput] = useState('');
  const [pwErr, setPwErr]     = useState('');
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [deleting, setDeleting] = useState(null);

  // Live-subscribe to Firestore replies collection
  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, 'replies'), orderBy('sentAt', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setReplies(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, [authed]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this reply? This cannot be undone.')) return;
    setDeleting(id);
    try { await deleteDoc(doc(db, 'replies', id)); }
    catch (e) { alert('Delete failed: ' + e.message); }
    finally { setDeleting(null); }
  };

  /* ── Password gate ── */
  if (!authed) {
    return (
      <div style={{ minHeight:'100vh', background:'#060606', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{
          width:'100%', maxWidth:340, margin:'0 16px',
          border:'1px solid rgba(212,175,106,0.2)', padding:'36px 28px',
          background:'rgba(255,255,255,0.025)', backdropFilter:'blur(20px)',
        }}>
          <div style={{ height:2, background:'linear-gradient(90deg,transparent,#D4AF6A,transparent)', marginBottom:24 }} />
          <h2 style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:16, color:'#F9F4EB', marginBottom:6, textAlign:'center' }}>
            Admin Inbox
          </h2>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontStyle:'italic', color:'rgba(249,244,235,0.4)', textAlign:'center', marginBottom:24 }}>
            PCU · ICT Department
          </p>
          <label style={{ display:'block', fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.28em', textTransform:'uppercase', color:'rgba(212,175,106,0.45)', marginBottom:10 }}>
            Admin Password
          </label>
          <input type="password" value={pwInput} onChange={e => { setPwInput(e.target.value); setPwErr(''); }}
            onKeyDown={e => { if (e.key === 'Enter') { if (pwInput === ADMIN_PASSWORD) setAuthed(true); else setPwErr('Incorrect password.'); }}}
            placeholder="Enter password"
            style={{
              width:'100%', background:'transparent', border:0, borderBottom:'1px solid rgba(212,175,106,0.3)',
              padding:'12px 4px', color:'#F9F4EB', fontFamily:"'Jost',sans-serif", fontSize:14,
              outline:'none', marginBottom:6,
            }}
          />
          {pwErr && <p style={{ fontFamily:"'Jost',sans-serif", fontSize:11, color:'rgba(239,68,68,0.8)', marginBottom:10 }}>✦ {pwErr}</p>}
          <div style={{ display:'flex', justifyContent:'center', marginTop:20 }}>
            <button onClick={() => { if (pwInput === ADMIN_PASSWORD) setAuthed(true); else setPwErr('Incorrect password.'); }}
              style={{
                fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.25em', textTransform:'uppercase',
                color:'#060606', background:'linear-gradient(135deg,#E8C97A,#B8860B)',
                border:'none', padding:'12px 40px', cursor:'pointer',
                clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
              }}>
              Enter
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Inbox ── */
  return (
    <div style={{ minHeight:'100vh', background:'#060606', color:'#F9F4EB' }}>

      <style>{`
        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom:'1px solid rgba(212,175,106,0.1)' }}>
        <div style={{ height:2, background:'linear-gradient(90deg,transparent,#D4AF6A,#E8C97A,#D4AF6A,transparent)' }} />
        <div style={{ maxWidth:760, margin:'0 auto', padding:'20px 24px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <h1 style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:18, color:'#F9F4EB', marginBottom:4 }}>
              Teacher Replies
            </h1>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(212,175,106,0.4)' }}>
              PCU · ICT Department Admin Inbox
            </p>
          </div>
          <div style={{
            background:'rgba(212,175,106,0.1)', border:'1px solid rgba(212,175,106,0.25)',
            padding:'6px 16px', borderRadius:2,
            fontFamily:"'Jost',sans-serif", fontSize:11, color:'rgba(212,175,106,0.7)',
          }}>
            {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:760, margin:'0 auto', padding:'28px 24px' }}>

        {loading && (
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:16, fontStyle:'italic', color:'rgba(249,244,235,0.35)', textAlign:'center', padding:'60px 0' }}>
            Loading replies…
          </p>
        )}

        {!loading && replies.length === 0 && (
          <div style={{ textAlign:'center', padding:'80px 0' }}>
            <p style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:14, color:'rgba(212,175,106,0.3)', marginBottom:10 }}>No Replies Yet</p>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:15, fontStyle:'italic', color:'rgba(249,244,235,0.25)' }}>
              When teachers reply to their letters, their messages will appear here.
            </p>
          </div>
        )}

        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {replies.map((reply, i) => {
            const sc = SEAL_COLORS[reply.teacherId] || { mid:'#D4AF6A', from:'#B8860B' };
            const isOpen = expanded === reply.id;
            return (
              <div key={reply.id} style={{
                border:`1px solid ${isOpen ? 'rgba(212,175,106,0.35)' : 'rgba(212,175,106,0.12)'}`,
                background: isOpen ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.015)',
                transition:'all 0.25s ease',
                animation:`fadeSlideUp 0.4s ease ${i * 0.06}s both`,
              }}>
                {/* Row header */}
                <div onClick={() => setExpanded(isOpen ? null : reply.id)}
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', cursor:'pointer' }}>

                  {/* Colour indicator */}
                  <div style={{
                    width:4, height:38, borderRadius:2, flexShrink:0,
                    background:`linear-gradient(to bottom,${sc.mid},${sc.from})`,
                  }} />

                  {/* Seal initial */}
                  <div style={{
                    width:36, height:36, borderRadius:'50%', flexShrink:0,
                    background:`radial-gradient(circle at 35% 30%,${sc.mid}80,${sc.from})`,
                    border:`1px solid ${sc.mid}50`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontFamily:"'Cinzel Decorative',serif", fontSize:9, color:'white', fontWeight:700,
                  }}>
                    {reply.teacherName?.split(' ').map(n=>n[0]).join('').slice(0,2)}
                  </div>

                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontSize:13, color:'#F9F4EB', fontWeight:500, marginBottom:2 }}>
                      {reply.teacherName}
                    </p>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontSize:10, color:'rgba(249,244,235,0.38)', letterSpacing:'0.1em', textTransform:'uppercase' }}>
                      {reply.subject}
                    </p>
                  </div>

                  {/* Preview snippet */}
                  {!isOpen && (
                    <p style={{
                      fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontStyle:'italic',
                      color:'rgba(249,244,235,0.4)', flex:2, overflow:'hidden',
                      textOverflow:'ellipsis', whiteSpace:'nowrap', minWidth:0,
                    }}>
                      "{reply.message?.slice(0,60)}{reply.message?.length > 60 ? '…' : ''}"
                    </p>
                  )}

                  <div style={{ textAlign:'right', flexShrink:0 }}>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontSize:10, color:'rgba(249,244,235,0.25)', marginBottom:4 }}>
                      {formatDate(reply.sentAt)}
                    </p>
                    <span style={{ fontSize:10, color:'rgba(212,175,106,0.4)' }}>
                      {isOpen ? '▲' : '▼'}
                    </span>
                  </div>
                </div>

                {/* Expanded message */}
                {isOpen && (
                  <div style={{ padding:'0 18px 18px 18px' }}>
                    <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.15),transparent)', marginBottom:16 }} />
                    <p style={{
                      fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontStyle:'italic',
                      color:'rgba(249,244,235,0.82)', lineHeight:1.8,
                      borderLeft:`3px solid ${sc.mid}60`, paddingLeft:16, marginBottom:16,
                    }}>
                      "{reply.message}"
                    </p>
                    <div style={{ display:'flex', justifyContent:'flex-end' }}>
                      <button onClick={() => handleDelete(reply.id)} disabled={deleting===reply.id} style={{
                        fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase',
                        color:'rgba(239,68,68,0.5)', background:'none',
                        border:'1px solid rgba(239,68,68,0.15)', padding:'7px 16px', cursor:'pointer',
                        transition:'all 0.2s',
                      }}
                        onMouseEnter={e => { e.currentTarget.style.color='rgba(239,68,68,0.8)'; e.currentTarget.style.borderColor='rgba(239,68,68,0.4)'; }}
                        onMouseLeave={e => { e.currentTarget.style.color='rgba(239,68,68,0.5)'; e.currentTarget.style.borderColor='rgba(239,68,68,0.15)'; }}
                      >
                        {deleting===reply.id ? 'Deleting…' : '✕ Delete'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
