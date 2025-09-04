import React, { useEffect, useState } from 'react';
import { fetchAllUsers } from '../api';

const AllUsersTable = ({ user }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAllUsers(user.role)
        .then(setUsers)
        .catch(err => console.error("Error fetching users:", err));
    }
  }, [user]);

  if (user?.role !== 'admin') {
    return <p>You are not authorized to view this page.</p>;
  }

  return (
    <div
  style={{
    padding: '2rem',
    maxWidth: '1000px',
    margin: '3rem auto',
    backgroundColor: '#fefefe',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    fontFamily: '"Segoe UI", sans-serif',
  }}
>
  <h2
    style={{
      textAlign: 'center',
      marginBottom: '1.5rem',
      color: '#2c3e50',
      fontSize: '2rem',
    }}
  >
    All Registered Users
  </h2>

  <table
    style={{
      width: '100%',
      borderCollapse: 'collapse',
      textAlign: 'left',
    }}
  >
    <thead>
      <tr style={{ backgroundColor: '#2d3436', color: 'white' }}>
        <th style={{ padding: '12px' }}>User ID</th>
        <th style={{ padding: '12px' }}>Email</th>
        <th style={{ padding: '12px' }}>Role</th>
      </tr>
    </thead>
    <tbody>
      {users.map((u, index) => (
        <tr
          key={u._id}
          style={{
            backgroundColor: index % 2 === 0 ? '#f4f4f4' : '#ffffff',
            borderBottom: '1px solid #ccc',
          }}
        >
          <td style={{ padding: '12px' }}>{u._id}</td>
          <td style={{ padding: '12px' }}>{u.email}</td>
          <td style={{ padding: '12px' }}>{u.role}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  );
};

export default AllUsersTable;