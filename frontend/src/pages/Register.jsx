import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };
  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '20px' }}>
      <h2>Register</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="Username" value={form.username}
        onChange={e => setForm({ ...form, username: e.target.value })}
        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }} />
      <input placeholder="Email" value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }} />
      <input type="password" placeholder="Password" value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }} />
      <button onClick={handleSubmit}
        style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none', cursor: 'pointer' }}>
        Register
      </button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}