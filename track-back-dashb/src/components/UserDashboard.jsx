import React, { useEffect, useState } from 'react';
import PostCard from './PostCard';
import PostForm from './PostForm';
import { fetchUserPosts } from '../api';

const UserDashboard = ({ user }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await fetchUserPosts(user.userId);
        setPosts(data);
      } catch (err) {
        console.error("Error fetching user posts:", err);
      }
    };
    fetchPosts();
  }, [user.userId]);

  return (
    <div
  style={{
    maxWidth: '900px',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#fdfdfd',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: '"Segoe UI", sans-serif',
  }}
>
  <h2
    style={{
      textAlign: 'center',
      color: '#2d3436',
      marginBottom: '2rem',
      fontSize: '2rem',
    }}
  >
    User Dashboard
  </h2>

  <div
    style={{
      marginBottom: '3rem',
    }}
  >
    <PostForm user={user} setPosts={setPosts} />
  </div>

  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    }}
  >
    {posts.map((post) => (
      <PostCard
        key={post._id}
        post={post}
        user={user}
        setPosts={setPosts}
        isUserDashboard={true}
      />
    ))}
  </div>
</div>

  );
};

export default UserDashboard;