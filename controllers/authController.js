const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authController = {
  // Register new user
  register: async (req, res) => {
    try {
      const { fullName, vitEmail, password } = req.body;

      // Validate VIT email
      if (!vitEmail.endsWith('@vit.ac.in')) {
        return res.status(400).json({ error: 'Please use a valid VIT email address' });
      }

      // Check if user already exists
      const existingUser = await db('users').where({ vitEmail }).first();
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email' });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Insert user
      const [userId] = await db('users').insert({
        fullName,
        vitEmail,
        passwordHash
      });

      // Generate JWT
      const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        message: 'User registered successfully',
        token,
        user: { id: userId, fullName, vitEmail }
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Server error during registration' });
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const { vitEmail, password } = req.body;

      // Find user
      const user = await db('users').where({ vitEmail }).first();
      if (!user) {
        return res.status(400).json({ error: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      if (!isValidPassword) {
        return res.status(400).json({ error: 'Invalid credentials' });
      }

      // Generate JWT
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

      res.json({
        message: 'Login successful',
        token,
        user: { 
          id: user.id, 
          fullName: user.fullName, 
          vitEmail: user.vitEmail,
          averageRating: user.averageRating,
          totalPoints: user.totalPoints
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Server error during login' });
    }
  }
};

module.exports = authController;