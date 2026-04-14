import React, { useEffect, useState } from 'react';

function FloatingCard({ emoji, title, sub, color, style }) {
  return (
    <div style={{
      position: 'absolute', background: 'rgba(255,255,255,0.07)',
      backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '14px', padding: '13px 17px',
      display: 'flex', alignItems: 'center', gap: '11px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
      animation: 'cardFloat 4s ease-in-out infinite',
      animationDelay: style?.animationDelay || '0s',
      zIndex: 2, minWidth: '190px', ...style,
    }}>
      <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{emoji}</div>
      <div>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{title}</div>
        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>{sub}</div>
      </div>
      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: color, marginLeft: 'auto', flexShrink: 0, boxShadow: `0 0 8px ${color}` }} />
    </div>
  );
}

function Landing({ onGetStarted }) {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", overflowX: 'hidden', background: '#f7f3ee' }}>

      {/* NAV */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '16px 64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrollY > 40 ? 'rgba(13,31,26,0.92)' : 'transparent', backdropFilter: scrollY > 40 ? 'blur(14px)' : 'none', borderBottom: scrollY > 40 ? '1px solid rgba(255,255,255,0.07)' : 'none', transition: 'all 0.3s ease' }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', color: '#fff', letterSpacing: '-0.3px' }}>Campus<span style={{ color: '#2d9e6e' }}>Connect</span></div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onGetStarted} style={{ padding: '9px 20px', borderRadius: '7px', border: '1.5px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontSize: '14px', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#fff'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>Sign In</button>
          <button onClick={onGetStarted} style={{ padding: '9px 22px', borderRadius: '7px', border: 'none', background: '#1a6b4a', color: '#fff', fontSize: '14px', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s ease', boxShadow: '0 4px 14px rgba(26,107,74,0.3)' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#2d9e6e'; e.currentTarget.style.transform = 'translateY(-1px)'; }} onMouseLeave={e => { e.currentTarget.style.background = '#1a6b4a'; e.currentTarget.style.transform = 'translateY(0)'; }}>Get Started</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0d1f1a 0%, #132a22 60%, #0d1f1a 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '120px 24px 80px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '64px 64px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '20%', left: '8%', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,158,110,0.18) 0%, transparent 70%)', animation: 'orbFloat 7s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '6%', width: '320px', height: '320px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,151,58,0.12) 0%, transparent 70%)', animation: 'orbFloat 9s ease-in-out infinite reverse', pointerEvents: 'none' }} />
        <FloatingCard style={{ top: '20%', left: '4%', animationDelay: '0s' }} emoji="🎒" title="Backpack Found" sub="Library, 2nd Floor" color="#2d9e6e" />
        <FloatingCard style={{ top: '24%', right: '3%', animationDelay: '1.2s' }} emoji="💻" title="MacBook Lost" sub="Cafeteria Area" color="#818cf8" />
        <FloatingCard style={{ bottom: '24%', left: '5%', animationDelay: '2s' }} emoji="🔑" title="Keys Returned!" sub="Claimed Successfully" color="#34d399" />
        <FloatingCard style={{ bottom: '20%', right: '4%', animationDelay: '0.6s' }} emoji="📱" title="Phone Found" sub="Parking Lot" color="#fb923c" />
        <div style={{ textAlign: 'center', maxWidth: '720px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '99px', border: '1px solid rgba(45,158,110,0.35)', background: 'rgba(45,158,110,0.1)', color: '#2d9e6e', fontSize: '13px', fontWeight: 500, marginBottom: '28px', animation: 'fadeUp 0.6s ease both' }}>✦ AI-Moderated Lost & Found System</div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(40px, 7vw, 76px)', color: '#ffffff', lineHeight: 1.08, letterSpacing: '-2px', marginBottom: '22px', animation: 'fadeUp 0.6s ease 0.1s both' }}>
            Lost something<br /><span style={{ background: 'linear-gradient(135deg, #2d9e6e, #1a6b4a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>on campus?</span>
          </h1>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: '500px', margin: '0 auto 38px', animation: 'fadeUp 0.6s ease 0.2s both' }}>CampusConnect helps you report, find and claim lost items on your college campus — with AI matching that connects lost items to found ones automatically.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeUp 0.6s ease 0.3s both' }}>
            <button onClick={onGetStarted} style={{ padding: '14px 30px', borderRadius: '8px', border: 'none', background: '#1a6b4a', color: '#fff', fontSize: '15px', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', fontWeight: 700, boxShadow: '0 0 32px rgba(26,107,74,0.35)', transition: 'all 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = '#2d9e6e'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '#1a6b4a'; }}>Report Lost Item →</button>
            <button onClick={onGetStarted} style={{ padding: '14px 30px', borderRadius: '8px', border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: '15px', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', fontWeight: 500, backdropFilter: 'blur(8px)', transition: 'all 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}>Browse Found Items</button>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.25)', fontSize: '12px', animation: 'bounce 2s ease-in-out infinite' }}><span>scroll</span><span>↓</span></div>
      </section>

      {/* STATS */}
      <section style={{ background: '#0d1f1a', padding: '56px 64px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {[{ value: '500+', label: 'Items Reported', color: '#2d9e6e' }, { value: '85%', label: 'Return Rate', color: '#818cf8' }, { value: '24h', label: 'Avg Return Time', color: '#34d399' }, { value: '1k+', label: 'Students Helped', color: '#fb923c' }].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '16px', borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.07)' : 'none', animation: `fadeUp 0.5s ease ${i*0.1}s both` }}>
            <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: '40px', color: s.color, lineHeight: 1, marginBottom: '8px' }}>{s.value}</div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: '#f7f3ee', padding: '96px 64px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', borderRadius: '99px', background: '#eaf4ef', color: '#1a6b4a', fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '14px' }}>How It Works</div>
            <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: '38px', color: '#1a1209', letterSpacing: '-0.8px' }}>Simple. Fast. Effective.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '22px' }}>
            {[
              { step: '01', emoji: '📝', title: 'Report It', desc: 'Lost something? Report it in under 2 minutes with description and photo.', color: '#2d9e6e', bg: '#eaf4ef' },
              { step: '02', emoji: '🤖', title: 'AI Matches', desc: 'Our AI scans found items and matches them using smart keyword matching.', color: '#818cf8', bg: '#f0effd' },
              { step: '03', emoji: '🎉', title: 'Get It Back', desc: 'Claim the matched item, provide proof of ownership, and collect it on campus.', color: '#fb923c', bg: '#fff4ed' },
            ].map((item, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '18px', padding: '34px 28px', border: '1.5px solid #e2d9ce', boxShadow: '0 2px 12px rgba(26,18,9,0.06)', transition: 'all 0.22s ease', animation: `fadeUp 0.5s ease ${i*0.12}s both` }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(26,18,9,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,18,9,0.06)'; }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '13px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '18px' }}>{item.emoji}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: item.color, letterSpacing: '1px', marginBottom: '8px' }}>STEP {item.step}</div>
                <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: '21px', color: '#1a1209', marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#6b6258', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ background: '#fff', padding: '96px 64px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', borderRadius: '99px', background: '#fdf6e8', color: '#c9973a', fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '14px' }}>Features</div>
            <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: '38px', color: '#1a1209', letterSpacing: '-0.8px' }}>Built for your campus.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '18px' }}>
            {[
              { emoji: '🤖', title: 'AI Matching', desc: 'Smart keyword matching connects lost items with found ones automatically.', color: '#818cf8', bg: '#f0effd' },
              { emoji: '🔐', title: 'Role Based Access', desc: 'Separate dashboards for students and admins with different permissions.', color: '#2d9e6e', bg: '#eaf4ef' },
              { emoji: '📸', title: 'Photo Upload', desc: 'Upload photos of lost or found items for better identification.', color: '#fb923c', bg: '#fff4ed' },
              { emoji: '⚡', title: 'Instant Reports', desc: 'Report lost or found items in under 2 minutes with our simple form.', color: '#c9973a', bg: '#fdf6e8' },
              { emoji: '📊', title: 'Admin Dashboard', desc: 'College admins get a full overview of all campus reports and statistics.', color: '#f472b6', bg: '#fdf2f8' },
              { emoji: '📱', title: 'Mobile Friendly', desc: 'Works perfectly on phones, tablets and desktops — report from anywhere.', color: '#60a5fa', bg: '#eff6ff' },
            ].map((f, i) => (
              <div key={i} style={{ background: '#faf7f3', borderRadius: '14px', padding: '26px 22px', border: '1.5px solid #e2d9ce', transition: 'all 0.22s ease', animation: `fadeUp 0.5s ease ${i*0.07}s both` }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(26,18,9,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '#faf7f3'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '11px', background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '21px', marginBottom: '14px' }}>{f.emoji}</div>
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#1a1209', marginBottom: '7px' }}>{f.title}</h3>
                <p style={{ fontSize: '13px', color: '#6b6258', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0d1f1a 0%, #132a22 100%)', padding: '96px 64px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,158,110,0.1) 0%, transparent 70%)', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: '46px', color: '#fff', letterSpacing: '-1.2px', lineHeight: 1.1, marginBottom: '18px' }}>Stop losing things<br /><span style={{ background: 'linear-gradient(135deg, #2d9e6e, #1a6b4a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>for good.</span></h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.45)', marginBottom: '34px', lineHeight: 1.7 }}>Join your campus community and never lose track of your belongings again.</p>
          <button onClick={onGetStarted} style={{ padding: '15px 38px', borderRadius: '8px', border: 'none', background: '#1a6b4a', color: '#fff', fontSize: '15px', fontFamily: "'DM Sans',sans-serif", cursor: 'pointer', fontWeight: 700, boxShadow: '0 0 32px rgba(26,107,74,0.3)', transition: 'all 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = '#2d9e6e'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '#1a6b4a'; }}>Get Started Free →</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0d1f1a', padding: '36px 64px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: '18px', color: '#fff' }}>Campus<span style={{ color: '#2d9e6e' }}>Connect</span></div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.25)' }}>AI-Moderated Lost & Found · Built for college campuses</div>
        <div style={{ display: 'flex', gap: '18px' }}>
          {['About','Contact','Privacy'].map(l => (<span key={l} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color='#fff'} onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.3)'}>{l}</span>))}
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');
        @keyframes orbFloat { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-28px) scale(1.04)} }
        @keyframes cardFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(6px)} }
      `}</style>
    </div>
  );
}

export default Landing;
