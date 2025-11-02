import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/landingPage';
import VendorListingPage from './components/vendorListingPage';
import BookingForm from './components/BookingForm';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import AppNavbar from './components/Navbar';
import LogoutButton from './components/LogoutButton';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CategorySelection from './components/CategorySelection';
import VendorList from './components/VendorList';
import VendorProfilePage from './components/VendorProfilePage';
import './app.css';

function App() {
  return (
    <Router>
      <AppNavbar/> {/* Navbar included here */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/vendors" element={<VendorListingPage />} />
        <Route path="/booking" element={<ProtectedRoute allowedRoles={['user']}><BookingForm /></ProtectedRoute>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/navbar" element={<AppNavbar />} />
        <Route path="/logoutButton" element={<LogoutButton />} />
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['admin', 'vendor']}>
        <Dashboard /></ProtectedRoute>} />
        <Route path="/vendor-categories" element={<CategorySelection />} />
        <Route path="/vendors/:category" element={<VendorList />} />
        <Route path="/vendors/:category/:vendorId" element={<VendorProfilePage />} />
      </Routes>
    </Router>
  );
}

export default App;
