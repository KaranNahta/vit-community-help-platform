import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axios.get('/api/users/leaderboard');
        setLeaderboard(response.data);
      } catch (error) {
        setError('Failed to load leaderboard');
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div style={containerStyle}>
        <div className="container">
          <div className="text-center">Loading leaderboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div className="container">
        <h1 className="text-center mb-4">Community Helpers Leaderboard</h1>
        <p className="text-center" style={subtitleStyle}>
          Top contributors to our VIT community help platform
        </p>

        {error && (
          <div className="error-message" style={errorStyle}>
            {error}
          </div>
        )}

        {leaderboard.length === 0 ? (
          <div className="card text-center" style={emptyStateStyle}>
            <h3>No helpers yet</h3>
            <p>Be the first to help someone and earn points!</p>
          </div>
        ) : (
          <div className="card" style={leaderboardStyle}>
            <div style={headerRowStyle}>
              <div style={rankHeaderStyle}>Rank</div>
              <div style={nameHeaderStyle}>Helper</div>
              <div style={ratingHeaderStyle}>Rating</div>
              <div style={pointsHeaderStyle}>Points</div>
            </div>
            
            {leaderboard.map((user, index) => (
              <div key={user.id} style={rowStyle}>
                <div style={rankStyle}>
                  {index === 0 && '🥇'}
                  {index === 1 && '🥈'}
                  {index === 2 && '🥉'}
                  {index > 2 && `#${index + 1}`}
                </div>
                <div style={nameStyle}>{user.fullName}</div>
                <div style={ratingStyle}>
                  ⭐ {user.averageRating > 0 ? user.averageRating : 'No rating'}
                </div>
                <div style={pointsStyle}>{user.totalPoints} pts</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const containerStyle = {
  minHeight: 'calc(100vh - 80px)',
  padding: '40px 0'
};

const subtitleStyle = {
  color: '#666',
  marginBottom: '32px'
};

const errorStyle = {
  marginBottom: '24px',
  padding: '12px',
  backgroundColor: '#FED7D7',
  borderRadius: '8px'
};

const emptyStateStyle = {
  padding: '60px 40px'
};

const leaderboardStyle = {
  maxWidth: '800px',
  margin: '0 auto'
};

const headerRowStyle = {
  display: 'grid',
  gridTemplateColumns: '80px 1fr 120px 100px',
  gap: '16px',
  padding: '16px 0',
  borderBottom: '2px solid var(--border)',
  fontWeight: 'bold',
  color: 'var(--primary-text)'
};

const rowStyle = {
  display: 'grid',
  gridTemplateColumns: '80px 1fr 120px 100px',
  gap: '16px',
  padding: '16px 0',
  borderBottom: '1px solid var(--border)',
  alignItems: 'center'
};

const rankHeaderStyle = {
  textAlign: 'center'
};

const nameHeaderStyle = {};

const ratingHeaderStyle = {
  textAlign: 'center'
};

const pointsHeaderStyle = {
  textAlign: 'center'
};

const rankStyle = {
  textAlign: 'center',
  fontSize: '1.2rem',
  fontWeight: 'bold'
};

const nameStyle = {
  fontWeight: '500'
};

const ratingStyle = {
  textAlign: 'center'
};

const pointsStyle = {
  textAlign: 'center',
  fontWeight: 'bold',
  color: 'var(--accent)'
};

export default LeaderboardPage;