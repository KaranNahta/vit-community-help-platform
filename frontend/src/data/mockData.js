// Mock data for GitHub Pages demo
export const mockUsers = [
  {
    id: 1,
    fullName: "Alice Johnson",
    vitEmail: "alice.johnson@vit.ac.in",
    averageRating: 4.8,
    totalPoints: 150
  },
  {
    id: 2,
    fullName: "Bob Smith",
    vitEmail: "bob.smith@vit.ac.in",
    averageRating: 4.6,
    totalPoints: 120
  },
  {
    id: 3,
    fullName: "Carol Davis",
    vitEmail: "carol.davis@vit.ac.in",
    averageRating: 4.9,
    totalPoints: 200
  },
  {
    id: 4,
    fullName: "David Chen",
    vitEmail: "david.chen@vit.ac.in",
    averageRating: 4.7,
    totalPoints: 180
  },
  {
    id: 5,
    fullName: "Emma Wilson",
    vitEmail: "emma.wilson@vit.ac.in",
    averageRating: 4.5,
    totalPoints: 90
  }
];

export const mockRequests = [
  {
    id: 1,
    title: "Help with React Hooks",
    description: "I'm struggling with useEffect and useState. Need someone to explain the concepts and help me debug my component.",
    status: "Open",
    isUrgent: true,
    createdAt: "2025-10-23T10:30:00Z",
    requesterId: 1,
    requesterName: "Alice Johnson",
    requesterRating: 4.8,
    helperId: null
  },
  {
    id: 2,
    title: "Database Design Help",
    description: "Working on a project that requires proper database normalization. Looking for guidance on designing efficient schemas.",
    status: "Open",
    isUrgent: false,
    createdAt: "2025-10-23T09:15:00Z",
    requesterId: 2,
    requesterName: "Bob Smith",
    requesterRating: 4.6,
    helperId: null
  },
  {
    id: 3,
    title: "Machine Learning Project Assistance",
    description: "Need help with feature selection and model evaluation for my classification project. Experience with scikit-learn preferred.",
    status: "Open",
    isUrgent: false,
    createdAt: "2025-10-23T08:45:00Z",
    requesterId: 3,
    requesterName: "Carol Davis",
    requesterRating: 4.9,
    helperId: null
  },
  {
    id: 4,
    title: "JavaScript Async/Await Concepts",
    description: "Having trouble understanding promises and async/await. Need clear explanations and practical examples.",
    status: "InProgress",
    isUrgent: true,
    createdAt: "2025-10-22T16:20:00Z",
    requesterId: 4,
    requesterName: "David Chen",
    requesterRating: 4.7,
    helperId: 5,
    helperName: "Emma Wilson"
  }
];

export const mockLeaderboard = mockUsers
  .sort((a, b) => b.totalPoints - a.totalPoints)
  .slice(0, 10);

export const mockReviews = [
  {
    id: 1,
    rating: 5,
    comment: "Excellent help! Very clear explanations and patient teaching.",
    requestId: 4,
    reviewerId: 4,
    revieweeId: 5
  }
];

// Demo user for authentication
export const demoUser = {
  id: 999,
  fullName: "Demo User",
  vitEmail: "demo@vit.ac.in",
  averageRating: 0,
  totalPoints: 0
};

// Check if we're in demo mode (GitHub Pages)
export const isDemoMode = () => {
  return window.location.hostname.includes('github.io') || 
         window.location.hostname === 'localhost' && !window.location.port;
};