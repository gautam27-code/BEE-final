import React, { useState } from 'react';
import { register } from '../api';

const Register = ({ onRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await register(email, password, role);
      setMessage(response.message);
      if (onRegister) onRegister();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div
  style={{
    maxWidth: '400px',
    margin: '50px auto',
    padding: '30px',
    borderRadius: '15px',
    background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
    color: '#333',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    fontFamily: '"Segoe UI", sans-serif',
  }}
>
  <h2 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '28px' }}>Register</h2>

  {message && (
    <p style={{ textAlign: 'center', color: 'red', marginBottom: '15px' }}>{message}</p>
  )}

  <form onSubmit={handleSubmit}>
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
        margin: '10px 0',
        borderRadius: '8px',
        border: 'none',
        fontSize: '16px',
      }}
    />

    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      style={{
        width: '100%',
        padding: '12px',
        margin: '10px 0 20px',
        borderRadius: '8px',
        border: 'none',
        fontSize: '16px',
        backgroundColor: '#fff',
        color: '#333',
      }}
    >
      <option value="user">User</option>
      <option value="admin">Admin</option>
    </select>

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
      Register
    </button>
  </form>
</div>

  );
};

export default Register;