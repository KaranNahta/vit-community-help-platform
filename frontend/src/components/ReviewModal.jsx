import React, { useState } from 'react';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';

const ReviewModal = ({ isOpen, onClose, request, revieweeId, revieweeName }) => {
  const [formData, setFormData] = useState({
    rating: 5,
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { showSuccess } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/reviews', {
        rating: parseInt(formData.rating),
        comment: formData.comment,
        requestId: request.id,
        revieweeId: revieweeId
      });
      
      setFormData({ rating: 5, comment: '' });
      onClose();
      showSuccess('Review submitted successfully!');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h2>Review {revieweeName}</h2>
          <button onClick={onClose} style={closeButtonStyle}>×</button>
        </div>
        
        <div style={requestInfoStyle}>
          <h4>Request: {request.title}</h4>
          <p>{request.description}</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Rating</label>
            <select
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value={5}>⭐⭐⭐⭐⭐ Excellent (5)</option>
              <option value={4}>⭐⭐⭐⭐ Good (4)</option>
              <option value={3}>⭐⭐⭐ Average (3)</option>
              <option value={2}>⭐⭐ Poor (2)</option>
              <option value={1}>⭐ Very Poor (1)</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Comment (Optional)</label>
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Share your experience..."
              rows={4}
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div style={actionsStyle}>
            <button 
              type="button" 
              onClick={onClose}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000
};

const modalStyle = {
  backgroundColor: 'var(--surface)',
  borderRadius: '12px',
  padding: '24px',
  width: '90%',
  maxWidth: '500px',
  maxHeight: '90vh',
  overflow: 'auto'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px'
};

const closeButtonStyle = {
  background: 'none',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  color: 'var(--primary-text)'
};

const requestInfoStyle = {
  backgroundColor: 'var(--background)',
  padding: '16px',
  borderRadius: '8px',
  marginBottom: '24px'
};

const actionsStyle = {
  display: 'flex',
  gap: '12px',
  justifyContent: 'flex-end',
  marginTop: '24px'
};

export default ReviewModal;