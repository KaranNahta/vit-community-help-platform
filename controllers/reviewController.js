const db = require('../config/database');

const reviewController = {
  // Create a new review
  createReview: async (req, res) => {
    try {
      const { rating, comment, requestId, revieweeId } = req.body;
      const reviewerId = req.user.userId;

      // Validate rating
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
      }

      // Check if request exists and is completed
      const request = await db('help_requests').where({ id: requestId }).first();
      if (!request) {
        return res.status(404).json({ error: 'Request not found' });
      }

      if (request.status !== 'Completed') {
        return res.status(400).json({ error: 'Can only review completed requests' });
      }

      // Check if reviewer is authorized (either requester or helper)
      if (request.requesterId !== reviewerId && request.helperId !== reviewerId) {
        return res.status(403).json({ error: 'Not authorized to review this request' });
      }

      // Check if review already exists
      const existingReview = await db('reviews')
        .where({ requestId, reviewerId })
        .first();

      if (existingReview) {
        return res.status(400).json({ error: 'Review already submitted for this request' });
      }

      // Insert review
      await db('reviews').insert({
        rating,
        comment,
        requestId,
        reviewerId,
        revieweeId
      });

      // Update reviewee's average rating
      const reviews = await db('reviews')
        .where({ revieweeId })
        .select('rating');

      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / reviews.length;

      await db('users')
        .where({ id: revieweeId })
        .update({ averageRating: averageRating.toFixed(2) });

      res.status(201).json({ message: 'Review submitted successfully' });
    } catch (error) {
      console.error('Create review error:', error);
      res.status(500).json({ error: 'Server error creating review' });
    }
  }
};

module.exports = reviewController;