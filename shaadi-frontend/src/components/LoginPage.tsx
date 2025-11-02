// src/components/LoginPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation  } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './auth.css';

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();
  const location = useLocation();
  const [bgImage, setBgImage] = useState('')
  const { login } = useAuth();

  const from = (location.state as any)?.from?.pathname || '/vendors';

  useEffect(() => {
    axios.get('/api/auth-background')
        .then(resp => {
           setBgImage(resp.data.imageUrl)
           // console.log("resultttt", resp)
           // console.log("resultttt", resp.data.imageUrl)
        }) 
        .catch(err => {
        console.log('Failed to load background image:', err)
      })
   
  },[])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      const {userData} = response.data; //assuming it returns payload {name,email,role,token}
      // console.log("usserdata", userData)
      login(userData); // Store full user obj
      navigate('/'); //redirect to original page
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      alert(errorMessage);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-left"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
        }}>
          <h1>Welcome to ShaadiFoods</h1>
          <p>
            Find & book the best caterers, halwais, and wedding vendors in Lucknow!
          </p>
        </div>

        <div className="auth-right">
          <h2 className="text-center mb-4">Login</h2>
          <Form onSubmit={handleSubmit}>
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

            <div className="d-grid mb-3">
              <Button variant="warning" type="submit" size="lg">
                Login
              </Button>
            </div>

            <div className="text-center">
              <small>
                Don’t have an account? <a href="/signup">Sign up</a>
              </small>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
