import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Login API
export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

// Register API
export const register = async (email, password, role) => {
  const response = await axios.post(`${API_URL}/register`, { email, password, role });
  return response.data;
};

// Fetch all posts (for guest view)
export const fetchPosts = async () => {
  const response = await axios.get(`${API_URL}/admin/posts`);
  return response.data;
};

// Fetch user posts (for user dashboard)
export const fetchUserPosts = async (userId) => {
  const response = await axios.get(`${API_URL}/posts/user/${userId}`);
  return response.data;
};

// Create a new post with image (for user dashboard)
export const createPost = async (formData) => {
  const response = await axios.post(`${API_URL}/posts`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Edit a post (for user dashboard)
export const editPost = async (id, title, description) => {
  const response = await axios.put(`${API_URL}/posts/${id}`, { title, description });
  return response.data;
};

// Delete a post (for admin dashboard)
export const deletePost = async (id, role) => {
  const response = await axios.delete(`${API_URL}/admin/posts/${id}?role=${role}`);
  return response.data;
};

// Fetch all users (for admin dashboard)
export const fetchAllUsers = async (role) => {
  const response = await axios.get(`${API_URL}/admin/users?role=${role}`);
  return response.data;
};
