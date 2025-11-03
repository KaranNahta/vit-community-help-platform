import React from 'react';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';

const RequestCard = ({ request, onRequestUpdate }) => {
  const { showSuccess, showError } = useNotification();

  const handleAccept = async () => {
    try {
      await axios.put(`/api/requests/${request.id}/accept`);
      onRequestUpdate();
      showSuccess('Request accepted successfully!');
    } catch (error) {
      showError(error.response?.data?.error || 'Failed to accept request');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="card">
      <div style={headerStyle}>
        <h3 style={titleStyle}>{request.title}</h3>
        {request.isUrgent && (
          <span className="urgent-badge">Urgent</span>
        )}
      </div>
      
      <p style={descriptionStyle}>{request.description}</p>
      
      <div style={metaStyle}>
        <div>
          <strong>Requested by:</strong> {request.requesterName}
        </div>
        <div>
          <strong>Rating:</strong> ⭐ {request.requesterRating || 'No rating yet'}
        </div>
        <div>
          <strong>Posted:</strong> {formatDate(request.createdAt)}
        </div>
      </div>
      
      <div style={actionsStyle}>
        <span className="status-badge status-open">Open</span>
        <button 
          className="btn btn-primary"
          onClick={handleAccept}
        >
          Accept Request
        </button>
      </div>
    </div>
  );
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '12px'
};

const titleStyle = {
  margin: 0,
  color: 'var(--primary-text)',
  fontSize: '1.25rem'
};

const descriptionStyle = {
  color: 'var(--primary-text)',
  marginBottom: '16px',
  lineHeight: '1.5'
};

const metaStyle = {
  fontSize: '0.9rem',
  color: '#666',
  marginBottom: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px'
};

const actionsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

export default RequestCard;