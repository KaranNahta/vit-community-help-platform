const express = require('express');
const reviewController = require('../controllers/reviewController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/reviews - Create a new review (requires auth)
router.post('/', authenticateToken, reviewController.createReview);

module.exports = router;