import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={containerStyle}>
      <div className="container">
        <h1 className="text-center mb-4">My Profile</h1>
        
        <div className="card" style={profileCardStyle}>
          <div style={avatarSectionStyle}>
            <div style={avatarStyle}>
              {user?.fullName?.charAt(0).toUpperCase()}
            </div>
            <h2>{user?.fullName}</h2>
            <p style={emailStyle}>{user?.vitEmail}</p>
          </div>
          
          <div style={statsStyle}>
            <div style={statItemStyle}>
              <div style={statValueStyle}>⭐ {user?.averageRating || '0.0'}</div>
              <div style={statLabelStyle}>Average Rating</div>
            </div>
            <div style={statItemStyle}>
              <div style={statValueStyle}>{user?.totalPoints || 0}</div>
              <div style={statLabelStyle}>Total Points</div>
            </div>
          </div>
          
          <div style={infoSectionStyle}>
            <h3>About</h3>
            <p>
              Welcome to your profile! Here you can see your community contribution stats. 
              Keep helping others to increase your rating and earn more points.
            </p>
            
            <h3 style={{ marginTop: '24px' }}>How to Earn Points</h3>
            <ul style={listStyle}>
              <li>Complete help requests: +10 points</li>
              <li>Receive positive reviews to improve your rating</li>
              <li>Stay active in the community</li>
            </ul>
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

const profileCardStyle = {
  maxWidth: '600px',
  margin: '0 auto'
};

const avatarSectionStyle = {
  textAlign: 'center',
  marginBottom: '32px'
};

const avatarStyle = {
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent)',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '2rem',
  fontWeight: 'bold',
  margin: '0 auto 16px'
};

const emailStyle = {
  color: '#666',
  margin: 0
};

const statsStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '24px',
  marginBottom: '32px',
  padding: '24px',
  backgroundColor: 'var(--background)',
  borderRadius: '8px'
};

const statItemStyle = {
  textAlign: 'center'
};

const statValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: 'var(--accent)',
  marginBottom: '8px'
};

const statLabelStyle = {
  color: '#666',
  fontSize: '0.9rem'
};

const infoSectionStyle = {
  lineHeight: '1.6'
};

const listStyle = {
  paddingLeft: '20px',
  color: '#666'
};

export default ProfilePage;