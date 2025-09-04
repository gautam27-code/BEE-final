import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostCard from './PostCard';
import { fetchPosts } from '../api';

const AdminDashboard = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getPosts = async () => {
      const data = await fetchPosts();
      setPosts(data);
    };
    getPosts();
  }, []);

  return (
    <>
      <div
  style={{
    maxWidth: '1000px',
    margin: '40px auto',
    padding: '30px',
    borderRadius: '15px',
    background: 'linear-gradient(135deg, #d4fc79, #96e6a1)',
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
    fontFamily: '"Segoe UI", sans-serif',
  }}
>
  <h2
    style={{
      textAlign: 'center',
      marginBottom: '30px',
      fontSize: '32px',
      color: '#2d3436',
    }}
  >
    Admin Dashboard
  </h2>

  {posts.length > 0 ? (
    posts.map((post) => (
      <div
        key={post._id}
        style={{
          marginBottom: '20px',
          padding: '20px',
          backgroundColor: '#ffffff',
          borderRadius: '10px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        }}
      >
        <PostCard post={post} user={user} setPosts={setPosts} />
      </div>
    ))
  ) : (
    <p style={{ textAlign: 'center', fontSize: '18px', color: '#555' }}>No posts available.</p>
  )}

  <div style={{ textAlign: 'center', marginTop: '40px' }}>
    <button
      onClick={() => navigate('/allUsers')}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        backgroundColor: '#00b894',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.3s ease',
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = '#019874')}
      onMouseOut={(e) => (e.target.style.backgroundColor = '#00b894')}
    >
      View All User Database
    </button>
  </div>
</div>

    </>
  );
};

export default AdminDashboard;