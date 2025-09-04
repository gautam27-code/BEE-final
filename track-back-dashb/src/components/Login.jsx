import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      onLogin({ role: data.role, userId: data.userId });
      if (data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form 
  onSubmit={handleSubmit}
  style={{
    maxWidth: '400px',
    margin: '50px auto',
    padding: '30px',
    borderRadius: '15px',
    background: 'linear-gradient(135deg, #6e8efb, #a777e3)',
    color: '#fff',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    fontFamily: '"Segoe UI", sans-serif',
  }}
>
  <h2 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '28px' }}>Login</h2>

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    style={{
      width: '100%',
      padding: '12px',
      margin: '10px 0',
      borderRadius: '8px',
      border: 'none',
      fontSize: '16px',
    }}
  />

  <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    style={{
      width: '100%',
      padding: '12px',
      margin: '10px 0 20px',
      borderRadius: '8px',
      border: 'none',
      fontSize: '16px',
    }}
  />

  <button
    type="submit"
    style={{
      width: '100%',
      padding: '12px',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: '#ff6b6b',
      color: '#fff',
      fontSize: '18px',
      cursor: 'pointer',
      transition: 'background 0.3s ease',
    }}
    onMouseOver={(e) => (e.target.style.backgroundColor = '#ff4e4e')}
    onMouseOut={(e) => (e.target.style.backgroundColor = '#ff6b6b')}
  >
    Login
  </button>

  <p style={{ textAlign: 'center', marginTop: '20px' }}>
    Don't have an account?{' '}
    <a href="/register" style={{ color: '#ffeaa7', textDecoration: 'underline' }}>
      Register here
    </a>
  </p>
</form>
  );
};

export default Login;