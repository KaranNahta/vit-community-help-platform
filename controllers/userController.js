const db = require('../config/database');

const userController = {
  // Get leaderboard (top 10 users by points)
  getLeaderboard: async (req, res) => {
    try {
      const leaderboard = await db('users')
        .select('id', 'fullName', 'averageRating', 'totalPoints')
        .orderBy('totalPoints', 'desc')
        .limit(10);

      res.json(leaderboard);
    } catch (error) {
      console.error('Leaderboard error:', error);
      res.status(500).json({ error: 'Server error fetching leaderboard' });
    }
  }
};

module.exports = userController;