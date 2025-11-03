const db = require('../config/database');

const requestController = {
  // Get all open requests
  getAllRequests: async (req, res) => {
    try {
      const requests = await db('help_requests')
        .join('users', 'help_requests.requesterId', 'users.id')
        .select(
          'help_requests.*',
          'users.fullName as requesterName',
          'users.averageRating as requesterRating'
        )
        .where('help_requests.status', 'Open')
        .orderBy('help_requests.createdAt', 'desc');

      res.json(requests);
    } catch (error) {
      console.error('Get requests error:', error);
      res.status(500).json({ error: 'Server error fetching requests' });
    }
  },

  // Get all requests (for user's own requests page)
  getAllRequestsForUser: async (req, res) => {
    try {
      const requests = await db('help_requests')
        .leftJoin('users as requester', 'help_requests.requesterId', 'requester.id')
        .leftJoin('users as helper', 'help_requests.helperId', 'helper.id')
        .select(
          'help_requests.*',
          'requester.fullName as requesterName',
          'requester.averageRating as requesterRating',
          'helper.fullName as helperName',
          'helper.averageRating as helperRating'
        )
        .orderBy('help_requests.createdAt', 'desc');

      res.json(requests);
    } catch (error) {
      console.error('Get all requests error:', error);
      res.status(500).json({ error: 'Server error fetching requests' });
    }
  },

  // Create new request
  createRequest: async (req, res) => {
    try {
      const { title, description, isUrgent } = req.body;
      const requesterId = req.user.userId;

      const [requestId] = await db('help_requests').insert({
        title,
        description,
        isUrgent: isUrgent || false,
        requesterId
      });

      res.status(201).json({
        message: 'Request created successfully',
        requestId
      });
    } catch (error) {
      console.error('Create request error:', error);
      res.status(500).json({ error: 'Server error creating request' });
    }
  },

  // Accept a request
  acceptRequest: async (req, res) => {
    try {
      const { id } = req.params;
      const helperId = req.user.userId;

      // Check if request exists and is open
      const request = await db('help_requests').where({ id }).first();
      if (!request) {
        return res.status(404).json({ error: 'Request not found' });
      }

      if (request.status !== 'Open') {
        return res.status(400).json({ error: 'Request is not available' });
      }

      if (request.requesterId === helperId) {
        return res.status(400).json({ error: 'Cannot accept your own request' });
      }

      // Update request
      await db('help_requests')
        .where({ id })
        .update({
          status: 'InProgress',
          helperId
        });

      res.json({ message: 'Request accepted successfully' });
    } catch (error) {
      console.error('Accept request error:', error);
      res.status(500).json({ error: 'Server error accepting request' });
    }
  },

  // Complete a request
  completeRequest: async (req, res) => {
    try {
      const { id } = req.params;
      const helperId = req.user.userId;

      // Check if request exists and user is the helper
      const request = await db('help_requests').where({ id }).first();
      if (!request) {
        return res.status(404).json({ error: 'Request not found' });
      }

      if (request.helperId !== helperId) {
        return res.status(403).json({ error: 'Not authorized to complete this request' });
      }

      if (request.status !== 'InProgress') {
        return res.status(400).json({ error: 'Request is not in progress' });
      }

      // Update request status
      await db('help_requests')
        .where({ id })
        .update({ status: 'Completed' });

      // Award points to helper
      await db('users')
        .where({ id: helperId })
        .increment('totalPoints', 10);

      res.json({ message: 'Request completed successfully' });
    } catch (error) {
      console.error('Complete request error:', error);
      res.status(500).json({ error: 'Server error completing request' });
    }
  }
};

module.exports = requestController;