import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div style={containerStyle}>
      <div className="container">
        <div style={heroStyle}>
          <h1 style={titleStyle}>VIT Community Help Platform</h1>
          <p style={subtitleStyle}>
            Connect with fellow VIT students to give and receive help with academic challenges
          </p>
          
          {!user ? (
            <div style={ctaStyle}>
              <Link to="/register" className="btn btn-primary" style={buttonStyle}>
                Get Started
              </Link>
              <Link to="/login" className="btn btn-secondary" style={buttonStyle}>
                Login
              </Link>
            </div>
          ) : (
            <div style={ctaStyle}>
              <Link to="/dashboard" className="btn btn-primary" style={buttonStyle}>
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
        
        <div style={featuresStyle}>
          <div className="grid grid-3">
            <div className="card" style={featureCardStyle}>
              <h3>🤝 Get Help</h3>
              <p>Post requests for academic assistance and connect with knowledgeable peers</p>
            </div>
            <div className="card" style={featureCardStyle}>
              <h3>💡 Share Knowledge</h3>
              <p>Help fellow students and build your reputation in the community</p>
            </div>
            <div className="card" style={featureCardStyle}>
              <h3>🏆 Earn Recognition</h3>
              <p>Gain points and ratings for your contributions to the community</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const containerStyle = {
  minHeight: 'calc(100vh - 80px)',
  padding: '40px 0'
};

const heroStyle = {
  textAlign: 'center',
  padding: '80px 0',
  marginBottom: '60px'
};

const titleStyle = {
  fontSize: '3rem',
  fontWeight: 'bold',
  marginBottom: '20px',
  color: 'var(--primary-text)'
};

const subtitleStyle = {
  fontSize: '1.25rem',
  color: '#666',
  marginBottom: '40px',
  maxWidth: '600px',
  margin: '0 auto 40px'
};

const ctaStyle = {
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
  flexWrap: 'wrap'
};

const buttonStyle = {
  padding: '16px 32px',
  fontSize: '18px'
};

const featuresStyle = {
  marginBottom: '60px'
};

const featureCardStyle = {
  textAlign: 'center',
  padding: '40px 20px'
};

export default HomePage;