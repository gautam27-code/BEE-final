import React from 'react';
import { deletePost } from '../api';

const PostCard = ({ post, user, setPosts, isUserDashboard }) => {
  const canDelete =
    (user?.role === 'admin') ||
    (isUserDashboard && post.userId === user.userId);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await deletePost(post._id, user?.role);
      setPosts(prev => prev.filter(p => p._id !== post._id));
    } catch (err) {
      alert("Failed to delete post");
    }
  };

  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '20px',
        margin: '20px 0',
        borderRadius: '12px',
        background: '#ffffff',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        fontFamily: '"Segoe UI", sans-serif',
        transition: 'transform 0.2s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <h4 style={{ marginBottom: '10px', fontSize: '22px', color: '#2d3436' }}>
        {post.title}
      </h4>
      <p style={{ fontSize: '16px', color: '#636e72', marginBottom: '15px' }}>
        {post.description}
      </p>
      {post.image && (
        <img
          src={`http://localhost:5000${post.image}`}
          alt="Post"
          style={{
            maxWidth: '100%',
            borderRadius: '8px',
            marginBottom: '15px',
            objectFit: 'cover',
          }}
        />
      )}
      {canDelete && (
        <button
          onClick={handleDelete}
          style={{
            padding: '10px 16px',
            fontSize: '14px',
            backgroundColor: '#ff6b6b',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#ee5253')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#ff6b6b')}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default PostCard;