import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={navContainerStyle}>
        <Link to="/dashboard" style={logoStyle}>
          VIT Community Help
        </Link>
        
        {user ? (
          <div style={navLinksStyle}>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/my-requests" style={linkStyle}>My Requests</Link>
            <Link to="/leaderboard" style={linkStyle}>Leaderboard</Link>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <span style={userInfoStyle}>Welcome, {user.fullName}</span>
            <button onClick={handleLogout} className="btn btn-secondary" style={logoutBtnStyle}>
              Logout
            </button>
          </div>
        ) : (
          <div style={navLinksStyle}>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const navStyle = {
  backgroundColor: 'var(--surface)',
  borderBottom: '1px solid var(--border)',
  padding: '1rem 0',
  position: 'sticky',
  top: 0,
  zIndex: 100
};

const navContainerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: 'var(--primary-text)',
  textDecoration: 'none'
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const linkStyle = {
  color: 'var(--primary-text)',
  textDecoration: 'none',
  fontWeight: '500'
};

const userInfoStyle = {
  color: 'var(--primary-text)',
  fontSize: '0.9rem'
};

const logoutBtnStyle = {
  padding: '8px 16px',
  fontSize: '14px'
};

export default Navbar;