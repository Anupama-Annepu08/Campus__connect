import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/users/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (response.ok) {
        const userData = await response.json();
        login(userData);
        navigate('/dashboard');
      } else {
        setError(await response.text());
      }
    } catch {
      setError('Cannot connect to server. Make sure Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0d1117 0%, #161b22 25%, #1a1f2e 50%, #1e2433 75%, #0d1117 100%)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated gradient orbs */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,70,229,0.15), transparent 70%)',
        filter: 'blur(60px)',
        animation: 'orbFloat 20s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-5%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)',
        filter: 'blur(60px)',
        animation: 'orbFloat 15s ease-in-out infinite reverse'
      }}></div>

      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        opacity: 0.3
      }}></div>

      <div style={{ width: '100%', maxWidth: '460px', position: 'relative', zIndex: 1 }}>
        {/* Header section with lock icon */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(99,102,241,0.15))',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            margin: '0 auto 24px',
            border: '2px solid rgba(99,102,241,0.3)',
            boxShadow: '0 8px 32px rgba(79,70,229,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            animation: 'scaleIn 0.5s cubic-bezier(0.4,0,0.2,1) both, glow 2s ease-in-out infinite alternate'
          }}>🔐</div>
          <h1 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '32px', 
            color: '#ffffff',
            marginBottom: '8px',
            letterSpacing: '-0.5px',
            textShadow: '0 2px 20px rgba(79,70,229,0.3)'
          }}>Admin Portal</h1>
          <p style={{ 
            color: 'rgba(255,255,255,0.5)', 
            fontSize: '15px',
            fontWeight: 500,
            letterSpacing: '0.5px'
          }}>CampusConnect — Restricted Access</p>
        </div>

        {/* Login card with glassmorphism */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255,255,255,0.1)',
          borderRadius: '24px',
          padding: '40px 36px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
          position: 'relative',
          animation: 'fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both 0.1s'
        }}>
          {/* Gradient border effect */}
          <div style={{
            position: 'absolute',
            inset: '-1px',
            borderRadius: '24px',
            padding: '1.5px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2), transparent)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            pointerEvents: 'none'
          }}></div>

          <h2 style={{ 
            fontSize: '22px', 
            marginBottom: '28px', 
            fontWeight: 600, 
            color: '#fff',
            fontFamily: 'var(--font-display)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span>🛡️</span> Admin Sign In
          </h2>

          {error && (
            <div style={{ 
              background: 'rgba(239,68,68,0.1)', 
              border: '1.5px solid rgba(239,68,68,0.3)', 
              borderRadius: '12px', 
              padding: '14px 18px', 
              marginBottom: '24px', 
              fontSize: '13px', 
              color: '#ff6b6b',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backdropFilter: 'blur(10px)'
            }}>
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '12px', 
                fontWeight: 600, 
                color: 'rgba(255,255,255,0.6)', 
                marginBottom: '8px',
                letterSpacing: '0.8px',
                textTransform: 'uppercase'
              }}>Admin Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@college.edu"
                required
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1.5px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.25s ease'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.15)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '12px', 
                fontWeight: 600, 
                color: 'rgba(255,255,255,0.6)', 
                marginBottom: '8px',
                letterSpacing: '0.8px',
                textTransform: 'uppercase'
              }}>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                required
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1.5px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.25s ease'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.15)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: loading ? 'rgba(79,70,229,0.5)' : 'linear-gradient(135deg, #4f46e5, #6366f1)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 4px 20px rgba(79,70,229,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                opacity: loading ? 0.7 : 1,
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 28px rgba(79,70,229,0.5), inset 0 1px 0 rgba(255,255,255,0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(79,70,229,0.4), inset 0 1px 0 rgba(255,255,255,0.2)';
                }
              }}
            >
              {loading ? '⏳ Verifying Credentials...' : '🔓 Access Admin Panel'}
            </button>
          </form>

          {/* Footer link */}
          <div style={{
            marginTop: '28px',
            paddingTop: '24px',
            borderTop: '1.5px solid rgba(255,255,255,0.08)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
              Not an admin?{' '}
              <Link
                to="/login"
                style={{
                  color: 'rgba(99,102,241,0.9)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgba(139,92,246,1)';
                  e.currentTarget.style.textDecoration = 'underline';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(99,102,241,0.9)';
                  e.currentTarget.style.textDecoration = 'none';
                }}
              >
                ← Student Login
              </Link>
            </p>
          </div>
        </div>

        {/* Security badge */}
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '12px',
          color: 'rgba(255,255,255,0.35)'
        }}>
          <span>🔒</span>
          <span>Secured with end-to-end encryption</span>
        </div>
      </div>

      <style>{`
        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          33% { transform: translate(30px, -30px) rotate(120deg); opacity: 0.8; }
          66% { transform: translate(-30px, 30px) rotate(240deg); opacity: 0.9; }
        }
        @keyframes glow {
          0% { box-shadow: 0 8px 32px rgba(79,70,229,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
          100% { box-shadow: 0 8px 40px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.15); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default AdminLogin;
