import { mockUsers, mockRequests, mockLeaderboard, demoUser } from '../data/mockData';

// Simulate API delays
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock localStorage for demo
const mockStorage = {
  token: null,
  user: null
};

export const demoApi = {
  // Authentication
  register: async (userData) => {
    await delay(1000);
    const token = 'demo_jwt_token_' + Date.now();
    const user = { ...demoUser, ...userData, id: Date.now() };
    
    mockStorage.token = token;
    mockStorage.user = user;
    
    return {
      data: {
        message: 'User registered successfully',
        token,
        user
      }
    };
  },

  login: async (credentials) => {
    await delay(800);
    
    // Accept any VIT email for demo
    if (!credentials.vitEmail.endsWith('@vit.ac.in')) {
      throw new Error('Please use a valid VIT email address');
    }
    
    const token = 'demo_jwt_token_' + Date.now();
    const user = demoUser;
    
    mockStorage.token = token;
    mockStorage.user = user;
    
    return {
      data: {
        message: 'Login successful',
        token,
        user
      }
    };
  },

  // Requests
  getRequests: async () => {
    await delay(500);
    return {
      data: mockRequests.filter(req => req.status === 'Open')
    };
  },

  createRequest: async (requestData) => {
    await delay(800);
    const newRequest = {
      id: Date.now(),
      ...requestData,
      status: 'Open',
      createdAt: new Date().toISOString(),
      requesterId: mockStorage.user?.id || demoUser.id,
      requesterName: mockStorage.user?.fullName || demoUser.fullName,
      requesterRating: mockStorage.user?.averageRating || 0,
      helperId: null
    };
    
    mockRequests.unshift(newRequest);
    
    return {
      data: {
        message: 'Request created successfully',
        requestId: newRequest.id
      }
    };
  },

  acceptRequest: async (requestId) => {
    await delay(600);
    const request = mockRequests.find(req => req.id === parseInt(requestId));
    if (request) {
      request.status = 'InProgress';
      request.helperId = mockStorage.user?.id || demoUser.id;
      request.helperName = mockStorage.user?.fullName || demoUser.fullName;
    }
    
    return {
      data: { message: 'Request accepted successfully' }
    };
  },

  completeRequest: async (requestId) => {
    await delay(600);
    const request = mockRequests.find(req => req.id === parseInt(requestId));
    if (request) {
      request.status = 'Completed';
    }
    
    return {
      data: { message: 'Request completed successfully' }
    };
  },

  // Reviews
  createReview: async (reviewData) => {
    await delay(700);
    return {
      data: { message: 'Review submitted successfully' }
    };
  },

  // Users
  getLeaderboard: async () => {
    await delay(400);
    return {
      data: mockLeaderboard
    };
  },

  getAllRequests: async () => {
    await delay(500);
    return {
      data: mockRequests
    };
  }
};

// Error simulation
export const createDemoError = (message) => ({
  response: {
    data: { error: message }
  }
});