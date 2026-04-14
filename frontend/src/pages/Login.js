import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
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
      const response = await fetch('/api/users/login', {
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
      background: 'linear-gradient(135deg, #f7f3ee 0%, #ede8e0 50%, #e8dfd1 100%)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative floating elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(26,107,74,0.08), rgba(45,158,110,0.12))',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '8%',
        width: '150px',
        height: '150px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(201,151,58,0.08), rgba(201,151,58,0.12))',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}>
        {/* Logo and title section */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, var(--green), var(--green-light))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            margin: '0 auto 20px',
            boxShadow: '0 8px 24px rgba(26,107,74,0.25)',
            animation: 'scaleIn 0.5s cubic-bezier(0.4,0,0.2,1) both'
          }}>🎓</div>
          <h1 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '34px', 
            color: 'var(--dark)',
            marginBottom: '8px',
            letterSpacing: '-0.5px'
          }}>CampusConnect</h1>
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '15px',
            fontWeight: 500
          }}>Student Portal</p>
        </div>

        {/* Login card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(26,107,74,0.1)',
          borderRadius: '24px',
          padding: '40px 36px',
          boxShadow: '0 20px 60px rgba(26,18,9,0.12), 0 0 1px rgba(26,107,74,0.2)',
          animation: 'fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both 0.1s'
        }}>
          <h2 style={{ 
            fontSize: '22px', 
            marginBottom: '28px', 
            fontWeight: 600,
            color: 'var(--dark)',
            fontFamily: 'var(--font-display)'
          }}>Welcome back 👋</h2>

          {error && (
            <div style={{ 
              background: 'linear-gradient(135deg, #fdf0f0, #fcf0f0)', 
              border: '1.5px solid #f5c6c6', 
              borderRadius: '12px', 
              padding: '14px 18px', 
              marginBottom: '24px', 
              fontSize: '13px', 
              color: '#c0392b',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '13px', 
                fontWeight: 600, 
                color: 'var(--text-primary)', 
                marginBottom: '8px' 
              }}>Email Address</label>
              <input 
                type="email" 
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                placeholder="student@college.edu" 
                required
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1.5px solid var(--border)',
                  borderRadius: '12px',
                  background: 'var(--bg)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                  transition: 'all 0.25s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--green)';
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(26,107,74,0.08)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.background = 'var(--bg)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '13px', 
                fontWeight: 600, 
                color: 'var(--text-primary)', 
                marginBottom: '8px' 
              }}>Password</label>
              <input 
                type="password" 
                name="password" 
                value={form.password} 
                onChange={handleChange} 
                placeholder="Enter your password" 
                required
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  border: '1.5px solid var(--border)',
                  borderRadius: '12px',
                  background: 'var(--bg)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                  transition: 'all 0.25s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--green)';
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(26,107,74,0.08)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.background = 'var(--bg)';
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
                background: loading ? 'var(--green)' : 'linear-gradient(135deg, var(--green), var(--green-light))',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 4px 16px rgba(26,107,74,0.3)',
                opacity: loading ? 0.7 : 1,
                transform: loading ? 'none' : 'translateY(0)'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(26,107,74,0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,107,74,0.3)';
                }
              }}
            >
              {loading ? '🔄 Signing in...' : '🚀 Sign In as Student'}
            </button>
          </form>

          {/* Links section */}
          <div style={{ 
            marginTop: '28px', 
            paddingTop: '24px', 
            borderTop: '1.5px solid var(--border-light)',
            textAlign: 'center' 
          }}>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Don't have an account?{' '}
              <Link 
                to="/register" 
                style={{ 
                  color: 'var(--green)', 
                  cursor: 'pointer', 
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
              >Register here</Link>
            </p>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Are you an admin?{' '}
              <Link 
                to="/admin/login" 
                style={{ 
                  color: 'var(--blue)', 
                  cursor: 'pointer', 
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
              >Admin Login →</Link>
            </p>
          </div>
        </div>

        {/* Footer text */}
        <p style={{ 
          textAlign: 'center', 
          marginTop: '24px', 
          fontSize: '12px', 
          color: 'var(--text-muted)' 
        }}>
          Secure login powered by CampusConnect
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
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

export default Login;
