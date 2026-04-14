import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', collegeName: '', phoneNumber: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        const data = await res.json();
        login(data);
        navigate('/dashboard');
      } else {
        setError(await res.text());
      }
    } catch {
      setError('Cannot connect to server. Make sure Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: 'Full Name',     name: 'fullName',     type: 'text',     placeholder: 'Your full name' },
    { label: 'Email Address', name: 'email',         type: 'email',    placeholder: 'your@email.com' },
    { label: 'Password',      name: 'password',      type: 'password', placeholder: 'Create a password' },
    { label: 'College Name',  name: 'collegeName',   type: 'text',     placeholder: 'Your college name' },
    { label: 'Phone Number',  name: 'phoneNumber',   type: 'text',     placeholder: 'Your phone number' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', color: 'var(--text-primary)' }}>CampusConnect</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>Create your account</p>
        </div>
        <div className="form-card" style={{ maxWidth: '100%' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '24px', fontWeight: 500 }}>Create Account</h2>
          {error && (
            <div style={{ background: 'var(--red-soft)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: '8px', padding: '12px 16px', marginBottom: '20px', fontSize: '13px', color: 'var(--red)' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {fields.map(f => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <input className="form-input" type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder} required />
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--green)', fontWeight: 500, textDecoration: 'none' }}>Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
