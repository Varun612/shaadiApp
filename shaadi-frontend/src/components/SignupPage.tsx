// src/components/SignupPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './auth.css';

const SignupPage = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('user')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth() // login(token) from AuthContext

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 1. Signup API call
      // console.log("Trying to signup with:", { username, email, password, role });
      await axios.post('http://localhost:5000/api/auth/signup', {
        username,
        email,
        password,
        role,
      });

      // 2. Auto login API call
      const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      // const token = loginRes.data.token;
      const userData = loginRes.data;
      login(userData); // Save user data
      navigate('/vendors'); // Redirect after login
      // if (userData.role === 'admin') navigate('/admin-dashboard');
      // else if (userData.role === 'vendor') navigate('/vendor-dashboard');
      // else navigate('/vendors');

    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Something went wrong.';
      alert(errorMessage);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-left">
          <h1>Join ShaadiFoods</h1>
          <p>
            Create an account and book your perfect wedding caterer or vendor in
            Lucknow.
          </p>
        </div>

        <div className="auth-right">
          <h2 className="text-center mb-4">Sign Up</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formBasicRole">
              <Form.Label>Role</Form.Label>
              <Form.Select value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="user">User</option>
              <option value="vendor">Vendor</option>
              </Form.Select>
            </Form.Group>

            <div className="d-grid mb-3">
              <Button variant="warning" type="submit" size="lg">
                Sign Up
              </Button>
            </div>

            <div className="text-center">
              <small>
                Already have an account? <Link to="/login">Login</Link>
              </small>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
