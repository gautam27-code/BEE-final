import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

// Importing Pages and Components
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import Login from './components/Login';
import Register from './components/Register';
import PostCard from './components/PostCard';
import PostForm from './components/PostForm';
import AllPosts from './components/AllPosts';
import AllUsersTable from './components/AllUsersTable';

const AppWrapper = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const handleLogin = ({ role, userId }) => {
    const userData = { role, userId };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/user');
    }
  };

  return (
    <Routes>
      {/* Home redirects to Login by default */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth Routes */}
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard Routes */}
      <Route path="/admin" element={<AdminDashboard user={user} />} />
      <Route path="/allPosts" element={<AllPosts user={user} />} />
      <Route path="/user" element={<UserDashboard user={user} />} />
      <Route path="/allUsers" element={<AllUsersTable user={user} />} />

      {/* Reusable Component Routes */}
      <Route path="/postform" element={<PostForm />} />
      <Route path="/postcard" element={<PostCard />} />
    </Routes>
  );
};

const App = () => (
  <Router>
    <AppWrapper />
  </Router>
);

export default App;