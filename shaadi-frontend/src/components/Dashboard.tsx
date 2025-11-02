import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface User {
  username: string;
  email: string;
  role: string
  // Add other fields as necessary
}

const Dashboard = () => {
  const { token } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {

      try {
        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })
        console.log("response from backend", response)
        setUser(response.data);
        navigate('/dashboard');
      } catch (error) {
        console.error('Error fetching user data:', error);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [token, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <p>No user data found. Please login.</p>;
  }

  return (
    <div className="container mt-5">
      <h2>User Dashboard</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      {/* Role-specific sections */}
      {user.role === 'admin' && (
        <div className="mt-4">
          <h4>Admin Panel</h4>
          <p>Welcome, admin! You can manage users, vendors, and bookings here.</p>
        </div>
      )}

      {user.role === 'vendor' && (
        <div className="mt-4">
          <h4>Vendor Panel</h4>
          <p>Welcome, vendor! You can manage your listings and bookings here.</p>
        </div>
      )}

      {user.role === 'user' && (
        <div className="mt-4">
          <h4>My Account</h4>
          <p>Welcome! View your bookings and profile info here.</p>
        </div>
      )}
    </div>
    // <div className="fluid-container mt-5">
    //   <h2>User Dashboard</h2>
    //   <p><strong>Username:</strong> {user.username}</p>
    //   <p><strong>Email:</strong> {user.email}</p>
    //   {/* Add more fields if available */}
    // </div>
  );
};

export default Dashboard;
