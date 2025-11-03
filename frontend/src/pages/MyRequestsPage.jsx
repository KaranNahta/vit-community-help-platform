import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import ReviewModal from '../components/ReviewModal';

const MyRequestsPage = () => {
  const [myRequests, setMyRequests] = useState([]);
  const [helpingRequests, setHelpingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewModal, setReviewModal] = useState({ isOpen: false, request: null, revieweeId: null, revieweeName: '' });
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchMyRequests = async () => {
    try {
      // Fetch all requests to filter by user
      const response = await axios.get('/api/requests/all'); // We'll need to create this endpoint
      const allRequests = response.data;
      
      // Filter requests where user is requester
      const asRequester = allRequests.filter(req => req.requesterId === user.id);
      
      // Filter requests where user is helper
      const asHelper = allRequests.filter(req => req.helperId === user.id);
      
      setMyRequests(asRequester);
      setHelpingRequests(asHelper);
      setError('');
    } catch (error) {
      setError('Failed to load your requests');
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRequests();
  }, [user.id]);

  const handleCompleteRequest = async (requestId) => {
    try {
      await axios.put(`/api/requests/${requestId}/complete`);
      fetchMyRequests();
      showSuccess('Request marked as completed!');
    } catch (error) {
      showError(error.response?.data?.error || 'Failed to complete request');
    }
  };

  const openReviewModal = (request, revieweeId, revieweeName) => {
    setReviewModal({
      isOpen: true,
      request,
      revieweeId,
      revieweeName
    });
  };

  const closeReviewModal = () => {
    setReviewModal({ isOpen: false, request: null, revieweeId: null, revieweeName: '' });
    fetchMyRequests(); // Refresh to update review status
  };

  const getStatusBadge = (status) => {
    const statusClass = `status-badge status-${status.toLowerCase()}`;
    return <span className={statusClass}>{status}</span>;
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div className="container">
          <div className="text-center">Loading your requests...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div className="container">
        <h1 className="text-center mb-4">My Requests</h1>

        {error && (
          <div className="error-message" style={errorStyle}>
            {error}
          </div>
        )}

        {/* Requests I Made */}
        <section style={sectionStyle}>
          <h2>Requests I Made</h2>
          {myRequests.length === 0 ? (
            <div className="card text-center" style={emptyStateStyle}>
              <p>You haven't made any requests yet.</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {myRequests.map(request => (
                <div key={request.id} className="card">
                  <div style={headerStyle}>
                    <h3>{request.title}</h3>
                    {getStatusBadge(request.status)}
                  </div>
                  <p style={descriptionStyle}>{request.description}</p>
                  
                  {request.helperName && (
                    <div style={metaStyle}>
                      <strong>Helper:</strong> {request.helperName}
                    </div>
                  )}
                  
                  <div style={actionsStyle}>
                    {request.status === 'Completed' && request.helperName && (
                      <button 
                        className="btn btn-primary"
                        onClick={() => openReviewModal(request, request.helperId, request.helperName)}
                      >
                        Review Helper
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Requests I'm Helping With */}
        <section style={sectionStyle}>
          <h2>Requests I'm Helping With</h2>
          {helpingRequests.length === 0 ? (
            <div className="card text-center" style={emptyStateStyle}>
              <p>You're not currently helping with any requests.</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {helpingRequests.map(request => (
                <div key={request.id} className="card">
                  <div style={headerStyle}>
                    <h3>{request.title}</h3>
                    {getStatusBadge(request.status)}
                  </div>
                  <p style={descriptionStyle}>{request.description}</p>
                  
                  <div style={metaStyle}>
                    <strong>Requested by:</strong> {request.requesterName}
                  </div>
                  
                  <div style={actionsStyle}>
                    {request.status === 'InProgress' && (
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleCompleteRequest(request.id)}
                      >
                        Mark as Completed
                      </button>
                    )}
                    {request.status === 'Completed' && (
                      <button 
                        className="btn btn-primary"
                        onClick={() => openReviewModal(request, request.requesterId, request.requesterName)}
                      >
                        Review Requester
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <ReviewModal 
          isOpen={reviewModal.isOpen}
          onClose={closeReviewModal}
          request={reviewModal.request}
          revieweeId={reviewModal.revieweeId}
          revieweeName={reviewModal.revieweeName}
        />
      </div>
    </div>
  );
};

const containerStyle = {
  minHeight: 'calc(100vh - 80px)',
  padding: '40px 0'
};

const sectionStyle = {
  marginBottom: '60px'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '12px'
};

const descriptionStyle = {
  color: 'var(--primary-text)',
  marginBottom: '16px',
  lineHeight: '1.5'
};

const metaStyle = {
  fontSize: '0.9rem',
  color: '#666',
  marginBottom: '16px'
};

const actionsStyle = {
  display: 'flex',
  gap: '12px',
  justifyContent: 'flex-end'
};

const errorStyle = {
  marginBottom: '24px',
  padding: '12px',
  backgroundColor: '#FED7D7',
  borderRadius: '8px'
};

const emptyStateStyle = {
  padding: '40px 20px'
};

export default MyRequestsPage;