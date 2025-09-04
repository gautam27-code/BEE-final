import React, { useState } from 'react';
import { createPost, fetchUserPosts } from '../api';

const PostForm = ({ user, setPosts }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('userId', user.userId);
      formData.append('title', title);
      formData.append('description', description);
      if (image) {
        formData.append('image', image);
      }

      await createPost(formData); // Your backend must handle multipart/form-data

      const updatedPosts = await fetchUserPosts(user.userId);
      setPosts(updatedPosts);

      // Reset form
      setTitle('');
      setDescription('');
      setImage(null);
      setPreviewUrl('');
    } catch (err) {
      alert("Failed to create post");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: '500px',
        margin: '3rem auto',
        padding: '2rem',
        borderRadius: '12px',
        backgroundColor: '#f9f9f9',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
        fontFamily: '"Segoe UI", sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
      }}
      encType="multipart/form-data"
    >
      <h2 style={{ textAlign: 'center', color: '#2d3436', marginBottom: '1rem' }}>
        Create a New Post
      </h2>

      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          fontSize: '16px',
        }}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        style={{
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          fontSize: '16px',
          resize: 'vertical',
          minHeight: '100px',
        }}
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        style={{ fontSize: '16px' }}
      />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          style={{
            maxWidth: '100%',
            borderRadius: '8px',
            marginTop: '0.5rem',
            objectFit: 'cover',
          }}
        />
      )}

      <button
        type="submit"
        style={{
          padding: '12px',
          fontSize: '16px',
          backgroundColor: '#0984e3',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#74b9ff')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#0984e3')}
      >
        Create Post
      </button>
    </form>
  );
};

export default PostForm;
