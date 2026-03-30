// src/components/ReplyModal.jsx
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function ReplyModal({ teacher, onClose }) {
  const [message, setMessage]   = useState('');
  const [sending, setSending]   = useState(false);
  const [sent, setSent]         = useState(false);
  const [error, setError]       = useState('');

  const handleSend = async () => {
    if (!message.trim()) { setError('Please write a message before sending.'); return; }
    setSending(true); setError('');

    // Safety timeout — if Firestore hangs for 10s, show error instead of freezing
    const timeout = setTimeout(() => {
      setSending(false);
      setError('Request timed out. Check your internet connection and try again.');
    }, 10000);

    try {
      console.log('[ReplyModal] Sending to Firestore...', { db, teacher });
      const docRef = await addDoc(collection(db, 'replies'), {
        teacherId:    teacher.id,
        teacherName:  teacher.name,
        subject:      teacher.subjectFull,
        message:      message.trim(),
        sentAt:       serverTimestamp(),
      });
      console.log('[ReplyModal] Saved successfully, doc ID:', docRef.id);
      clearTimeout(timeout);
      setSent(true);
    } catch (err) {
      clearTimeout(timeout);
      console.error('[ReplyModal] Firestore error:', err.code, err.message);
      setError(`Error: ${err.message || 'Unknown error. Check console (F12) for details.'}`);
    } finally {
      setSending(false);
    }
  };

  const rc = teacher.sealColor;

  return (
    /* Backdrop */
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(6,6,6,0.82)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
      animation: 'fadeInBackdrop 0.3s ease',
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>

      <style>{`
        @keyframes fadeInBackdrop { from{opacity:0} to{opacity:1} }
        @keyframes modalSlideUp   { from{opacity:0;transform:translateY(28px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        .reply-textarea:focus { outline: none; border-color: rgba(212,175,106,0.65) !important; box-shadow: 0 0 0 1px rgba(212,175,106,0.2); }
      `}</style>

      {/* Modal box */}
      <div style={{
        width: '100%', maxWidth: 480,
        background: 'linear-gradient(160deg, #111007, #0A0804)',
        border: '1px solid rgba(212,175,106,0.22)',
        borderRadius: 2,
        boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,175,106,0.07)',
        animation: 'modalSlideUp 0.4s cubic-bezier(0.16,1,0.3,1)',
        overflow: 'hidden',
      }}>

        {/* Top accent bar in teacher colour */}
        <div style={{ height: 2, background: `linear-gradient(90deg,transparent,${rc.mid},${rc.light},${rc.mid},transparent)` }} />

        <div style={{ padding: '28px 28px 24px' }}>

          {!sent ? (
            <>
              {/* Header */}
              <div style={{ marginBottom: 22 }}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.3em', textTransform:'uppercase', color:'rgba(212,175,106,0.45)', marginBottom:7 }}>
                  Your Reply
                </p>
                <h3 style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:16, color:'#F9F4EB', fontWeight:700, marginBottom:5, lineHeight:1.2 }}>
                  Write to the Students
                </h3>
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontStyle:'italic', color:'rgba(249,244,235,0.4)', lineHeight:1.6 }}>
                  {teacher.salutation} · {teacher.subjectFull}
                </p>
              </div>

              {/* Divider */}
              <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.2),transparent)', marginBottom:22 }} />

              {/* Textarea */}
              <label style={{ display:'block', fontFamily:"'Jost',sans-serif", fontSize:9, letterSpacing:'0.28em', textTransform:'uppercase', color:'rgba(212,175,106,0.4)', marginBottom:10 }}>
                Your Message
              </label>
              <textarea
                className="reply-textarea"
                value={message}
                onChange={e => { setMessage(e.target.value); setError(''); }}
                placeholder="Share your thoughts, gratitude, or a message for the students who wrote this letter for you…"
                rows={5}
                style={{
                  width: '100%', background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(212,175,106,0.2)',
                  padding: '14px 16px', color: '#F9F4EB',
                  fontFamily: "'Cormorant Garamond',serif", fontSize: 15,
                  lineHeight: 1.75, resize: 'vertical', borderRadius: 1,
                  transition: 'border-color 0.3s',
                }}
              />

              {/* Char count */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:6 }}>
                <div>
                  {error && (
                    <p style={{ fontFamily:"'Jost',sans-serif", fontSize:11, color:'rgba(239,68,68,0.8)' }}>
                      ✦ {error}
                    </p>
                  )}
                </div>
                <span style={{ fontFamily:"'Jost',sans-serif", fontSize:10, color:'rgba(249,244,235,0.2)' }}>
                  {message.length} chars
                </span>
              </div>

              {/* Actions */}
              <div style={{ display:'flex', gap:12, marginTop:22, justifyContent:'flex-end' }}>
                <button onClick={onClose} style={{
                  fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase',
                  color:'rgba(249,244,235,0.35)', background:'none',
                  border:'1px solid rgba(249,244,235,0.1)', padding:'11px 24px', cursor:'pointer',
                  transition:'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='rgba(249,244,235,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='rgba(249,244,235,0.1)'}
                >
                  Cancel
                </button>
                <button onClick={handleSend} disabled={sending} style={{
                  fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.22em', textTransform:'uppercase',
                  color:'#060606', border:'none', cursor: sending ? 'not-allowed' : 'pointer',
                  padding:'11px 32px', opacity: sending ? 0.7 : 1,
                  background:`linear-gradient(135deg,${rc.light},${rc.mid},${rc.from})`,
                  clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
                  transition:'all 0.3s',
                }}
                  onMouseEnter={e => { if(!sending){ e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 10px 30px rgba(0,0,0,0.3)'; }}}
                  onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}
                >
                  {sending ? 'Sending…' : 'Send Reply'}
                </button>
              </div>
            </>
          ) : (
            /* Success state */
            <div style={{ textAlign:'center', padding:'16px 0' }}>
              {/* Animated seal */}
              <div style={{
                width: 64, height: 64, borderRadius: '50%', margin: '0 auto 20px',
                background: `radial-gradient(circle at 35% 30%, ${rc.light}, ${rc.mid}, ${rc.from})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 32px ${rc.from}60`,
                animation: 'modalSlideUp 0.5s cubic-bezier(0.34,1.56,0.64,1)',
              }}>
                <span style={{ fontSize: 24 }}>✓</span>
              </div>

              <h3 style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:16, color:'#F9F4EB', marginBottom:10 }}>
                Message Sent
              </h3>
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:15, fontStyle:'italic', color:'rgba(249,244,235,0.5)', lineHeight:1.7, marginBottom:24, maxWidth:320, margin:'0 auto 24px' }}>
                Your reply has been delivered. The students' hearts will be full knowing their words reached you.
              </p>

              <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.2),transparent)', marginBottom:22 }} />

              <button onClick={onClose} style={{
                fontFamily:"'Jost',sans-serif", fontSize:10, letterSpacing:'0.22em', textTransform:'uppercase',
                color:'#060606', border:'none', cursor:'pointer', padding:'12px 40px',
                background:`linear-gradient(135deg,${rc.light},${rc.mid})`,
                clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
              }}>
                Close
              </button>
            </div>
          )}
        </div>

        <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,106,0.25),transparent)' }} />
      </div>
    </div>
  );
}
