import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RequestCard from '../components/RequestCard';
import PostRequestModal from '../components/PostRequestModal';
import { isDemoMode } from '../data/mockData';
import { demoApi } from '../services/demoApi';

const DashboardPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');

  const fetchRequests = async () => {
    try {
      let response;
      
      if (isDemoMode()) {
        response = await demoApi.getRequests();
      } else {
        response = await axios.get('/api/requests');
      }
      
      setRequests(response.data);
      setError('');
    } catch (error) {
      setError('Failed to load requests');
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleRequestUpdate = () => {
    fetchRequests();
  };

  const handleRequestCreated = () => {
    fetchRequests();
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div className="text-center">Loading requests...</div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div className="container">
        {isDemoMode() && (
          <div style={demoBannerStyle}>
            🚀 <strong>Demo Mode</strong> - This is a live demo with mock data. 
            <a href="https://github.com/KaranNahta/vit-community-help-platform" target="_blank" rel="noopener noreferrer">
              View Source Code
            </a>
          </div>
        )}
        
        <div style={headerStyle}>
          <h1>Community Help Dashboard</h1>
          <button 
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Post Help Request
          </button>
        </div>

        {error && (
          <div className="error-message" style={errorStyle}>
            {error}
          </div>
        )}

        {requests.length === 0 ? (
          <div className="card text-center" style={emptyStateStyle}>
            <h3>No open requests at the moment</h3>
            <p>Be the first to post a help request or check back later!</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {requests.map(request => (
              <RequestCard 
                key={request.id} 
                request={request} 
                onRequestUpdate={handleRequestUpdate}
              />
            ))}
          </div>
        )}

        <PostRequestModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onRequestCreated={handleRequestCreated}
        />
      </div>
    </div>
  );
};

const containerStyle = {
  minHeight: 'calc(100vh - 80px)',
  padding: '40px 0'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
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

const demoBannerStyle = {
  backgroundColor: 'var(--accent)',
  color: 'white',
  padding: '12px 20px',
  borderRadius: '8px',
  marginBottom: '24px',
  textAlign: 'center'
};

export default DashboardPage;