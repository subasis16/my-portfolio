import React from 'react';

export default function CodefetchMockup() {
  return (
    <div style={{
      backgroundColor: '#0a0a0f',
      backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(30, 30, 45, 1) 0%, rgba(5, 5, 10, 1) 100%)',
      color: '#fff',
      padding: '2rem',
      borderRadius: '8px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: '400px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Grid background effect */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        opacity: 0.3,
        zIndex: 0
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1, marginBottom: '4rem' }}>
        <div style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '0.5px' }}>CODEFETCH</div>
        <div style={{ display: 'flex', gap: '1.2rem', fontSize: '0.55rem', color: '#777', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
          <span style={{ cursor: 'pointer' }}>CHEAT SHEETS +</span>
          <span style={{ cursor: 'pointer' }}>LANGUAGES +</span>
          <span style={{ cursor: 'pointer' }}>BLUEPRINT +</span>
          <span style={{ cursor: 'pointer' }}>SETUP</span>
          <span style={{ cursor: 'pointer' }}>BUGS & FIXES</span>
          <span style={{ cursor: 'pointer' }}>TOOLS</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ color: '#666', fontSize: '0.6rem', border: '1px solid #222', padding: '0.3rem 0.6rem', borderRadius: '4px', display: 'flex', alignItems: 'center', background: '#111' }}>
            <span style={{ marginRight: '6px', fontSize: '0.7rem' }}>🔍</span> CMD + K
          </div>
          <button style={{ background: '#fff', color: '#000', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '1px', cursor: 'pointer' }}>SNIPPETS</button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, flex: 1, justifyContent: 'center' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: 800, margin: 0, lineHeight: 1.1, textAlign: 'center', letterSpacing: '-1px' }}>
          Recall anything in<br/>
          <span style={{ color: '#b0b5c0' }}>Seconds</span>
        </h1>
        <p style={{ color: '#88909e', textAlign: 'center', maxWidth: '500px', marginTop: '1.5rem', fontSize: '0.9rem', lineHeight: 1.5 }}>
          The coding cheat-sheet and documentation platform designed for developers who build fast. Stop context switching. <span style={{ color: '#fff', fontWeight: 600 }}>Start shipping.</span>
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
          <button style={{ background: '#fff', color: '#000', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', boxShadow: '0 0 20px rgba(255,255,255,0.2)' }}>Dashboard</button>
          <button style={{ background: 'transparent', color: '#fff', border: '1px solid #333', padding: '0.7rem 1.5rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer', transition: 'background 0.2s' }}>View Documentation</button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ zIndex: 1, borderTop: '1px solid #1a1a24', paddingTop: '1.5rem', marginTop: '4rem', textAlign: 'center' }}>
        <div style={{ fontSize: '0.6rem', color: '#555', letterSpacing: '2px', marginBottom: '1.5rem', fontWeight: 700 }}>POWERING DEVELOPERS WORKING WITH</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', color: '#444', fontSize: '1rem', fontWeight: 800 }}>
          <span>PHP</span>
          <span>Ruby</span>
          <span>Dart</span>
          <span>Solidity</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>Docker</span>
        </div>
      </div>
    </div>
  )
}
