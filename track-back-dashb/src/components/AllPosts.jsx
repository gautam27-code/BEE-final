import React, { useEffect, useState } from 'react';
import PostCard from './PostCard';
import { fetchPosts } from '../api';

const AllPosts = ({ user }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      const data = await fetchPosts();
      setPosts(data);
    };
    getPosts();
  }, []);

  return (
    <div
  style={{
    maxWidth: '900px',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#fefefe',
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
    All Users' Posts
  </h2>

  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    }}
  >
    {posts.map((post) => (
      <PostCard key={post._id} post={post} user={user} setPosts={setPosts} />
    ))}
  </div>
</div>

  );
};

export default AllPosts;