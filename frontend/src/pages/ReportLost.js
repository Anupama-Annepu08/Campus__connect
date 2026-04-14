import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const categories = ['Electronics','Documents','Clothing','Accessories','Books','Sports Equipment','Keys','Jewellery','Other'];

function ReportLost() {
  const { user } = useAuth();
  const [form, setForm]           = useState({ title: '', description: '', category: '', location: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/items/report/${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'LOST', dateLostOrFound: new Date().toISOString() })
      });
      if (res.ok) {
        setSubmitted(true);
        setForm({ title: '', description: '', category: '', location: '' });
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setError(await res.text());
      }
    } catch {
      setError('Cannot connect to server. Make sure Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Report a Lost Item</h2>
        <p>Fill in the details below. An admin will review and approve your report.</p>
      </div>

      {submitted && (
        <div style={{ background: 'var(--green-soft)', border: '1px solid rgba(26,107,74,0.2)', borderRadius: '8px', padding: '14px 20px', marginBottom: '24px', color: 'var(--green)', fontSize: '14px' }}>
          ✓ Your lost item has been submitted! It will appear after admin approval.
        </div>
      )}
      {error && (
        <div style={{ background: 'var(--red-soft)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: '8px', padding: '14px 20px', marginBottom: '24px', color: 'var(--red)', fontSize: '14px' }}>
          {error}
        </div>
      )}

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group"><label className="form-label">Item Name *</label><input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="e.g. MacBook Pro Silver" required /></div>
        <div className="form-group"><label className="form-label">Description *</label><textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} placeholder="Describe the item — color, brand, unique marks..." required /></div>
        <div className="form-group"><label className="form-label">Category *</label>
          <select className="form-select" name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group"><label className="form-label">Last Known Location *</label><input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Library 2nd Floor" required /></div>
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Submitting...' : 'Submit Report'}</button>
          <button type="button" className="btn-secondary" onClick={() => setForm({ title: '', description: '', category: '', location: '' })}>Clear</button>
        </div>
      </form>
    </div>
  );
}

export default ReportLost;
