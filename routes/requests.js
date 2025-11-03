const express = require('express');
const requestController = require('../controllers/requestController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/requests - Get all open requests
router.get('/', requestController.getAllRequests);

// GET /api/requests/all - Get all requests (requires auth)
router.get('/all', authenticateToken, requestController.getAllRequestsForUser);

// POST /api/requests - Create new request (requires auth)
router.post('/', authenticateToken, requestController.createRequest);

// PUT /api/requests/:id/accept - Accept a request (requires auth)
router.put('/:id/accept', authenticateToken, requestController.acceptRequest);

// PUT /api/requests/:id/complete - Complete a request (requires auth)
router.put('/:id/complete', authenticateToken, requestController.completeRequest);

module.exports = router;