# 🎓 VIT Community Help Platform

<div align="center">

![VIT Community Help](https://img.shields.io/badge/VIT-Community%20Help-orange?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

*A full-stack web application connecting VIT students for academic collaboration and peer support*

[🚀 Live Demo](#getting-started) • [📖 Documentation](#api-documentation) • [🤝 Contributing](#contributing)

</div>

## ✨ Features

### 🔐 **Authentication & Security**
- Secure JWT-based authentication
- VIT email validation (@vit.ac.in)
- Password hashing with bcrypt
- Protected routes and API endpoints

### 📝 **Request Management**
- Create detailed help requests
- Browse and filter available requests
- Accept and manage requests
- Real-time status updates
- Urgent request flagging

### ⭐ **Rating & Feedback System**
- 5-star rating system
- Detailed feedback comments
- Average rating calculation
- Review history tracking

### 🏆 **Gamification & Leaderboard**
- Points system (10 points per completed request)
- Community leaderboard
- User statistics and achievements
- Helper recognition system

### 🎨 **Modern UI/UX**
- Responsive design for all devices
- Campus Rush color palette
- Loading states and error handling
- Success notifications
- Intuitive navigation

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: SQLite3 with Knex.js query builder
- **Authentication**: JWT tokens
- **Security**: bcrypt password hashing
- **API**: RESTful endpoints

### Frontend
- **Framework**: React.js 18 with Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS Custom Properties
- **State Management**: React Context API

## 📁 Project Structure

```
vit-community-help/
├── 📄 server.js                    # Express server entry point
├── 📄 knexfile.js                  # Database configuration
├── 📄 package.json                 # Backend dependencies
├── 📄 .env                         # Environment variables
├── 📄 .gitignore                   # Git ignore rules
├── 📄 README.md                    # Project documentation
│
├── 📁 data/                        # SQLite database storage
│   └── community_help.db3
│
├── 📁 migrations/                  # Database migrations
│   └── 20251023124020_initial_schema.js
│
├── 📁 controllers/                 # Business logic
│   ├── authController.js
│   ├── requestController.js
│   └── reviewController.js
│
├── 📁 routes/                      # API endpoints
│   ├── auth.js
│   ├── requests.js
│   ├── reviews.js
│   └── users.js
│
├── 📁 middleware/                  # Custom middleware
│   └── auth.js
│
├── 📁 config/                      # Configuration files
│   └── database.js
│
└── 📁 frontend/                    # React application
    ├── 📄 package.json             # Frontend dependencies
    ├── 📄 vite.config.js           # Vite configuration
    ├── 📄 index.html               # HTML template
    │
    └── 📁 src/
        ├── 📄 main.jsx             # React entry point
        ├── 📄 App.jsx              # Main app component
        ├── 📄 index.css            # Global styles
        │
        ├── 📁 components/          # Reusable components
        │   ├── Navbar.jsx
        │   ├── RequestCard.jsx
        │   ├── PostRequestModal.jsx
        │   ├── ReviewModal.jsx
        │   └── Notification.jsx
        │
        ├── 📁 pages/               # Page components
        │   ├── HomePage.jsx
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── LeaderboardPage.jsx
        │   ├── ProfilePage.jsx
        │   └── MyRequestsPage.jsx
        │
        └── 📁 context/             # React context
            ├── AuthContext.jsx
            └── NotificationContext.jsx
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Update .env file with your settings
JWT_SECRET=your_secure_jwt_secret_here
PORT=5000
NODE_ENV=development
```

3. Run database migrations:
```bash
npm run migrate
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Requests
- `GET /api/requests` - Get all open requests
- `POST /api/requests` - Create new request (auth required)
- `PUT /api/requests/:id/accept` - Accept request (auth required)
- `PUT /api/requests/:id/complete` - Complete request (auth required)

### Reviews
- `POST /api/reviews` - Submit review (auth required)

### Users
- `GET /api/users/leaderboard` - Get top 10 users

## Database Schema

### Users Table
- `id` - Primary key
- `fullName` - User's full name
- `vitEmail` - VIT email address (unique)
- `passwordHash` - Hashed password
- `averageRating` - Average rating (0.0-5.0)
- `totalPoints` - Points earned

### Help Requests Table
- `id` - Primary key
- `title` - Request title
- `description` - Detailed description
- `status` - Open/InProgress/Completed/Cancelled
- `isUrgent` - Urgent flag
- `createdAt` - Creation timestamp
- `requesterId` - Foreign key to users
- `helperId` - Foreign key to users (nullable)

### Reviews Table
- `id` - Primary key
- `rating` - Rating (1-5)
- `comment` - Optional comment
- `requestId` - Foreign key to help_requests
- `reviewerId` - Foreign key to users
- `revieweeId` - Foreign key to users

## Color Palette (Campus Rush Theme)

- Primary Text: `#2D3748`
- Accent: `#F6AD55`
- Background: `#F7FAFC`
- Surface: `#FFFFFF`
- Border: `#E2E8F0`

## Development

### Running in Development Mode

Backend:
```bash
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
##
 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download here](https://git-scm.com/)

### 📥 Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/vit-community-help.git
cd vit-community-help
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd frontend
npm install
cd ..
```

4. **Set up environment variables**
```bash
# Create .env file in root directory
JWT_SECRET=your_super_secure_jwt_secret_key_here_change_in_production
PORT=5001
NODE_ENV=development
```

5. **Initialize the database**
```bash
npm run migrate
```

### 🏃‍♂️ Running the Application

1. **Start the backend server**
```bash
npm run dev
```
Backend will run on `http://localhost:5001`

2. **Start the frontend (in a new terminal)**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

3. **Open your browser and navigate to `http://localhost:3000`**

### 🎯 Quick Test

1. Register with a VIT email (e.g., `john.doe@vit.ac.in`)
2. Create a help request
3. Register another user and accept the request
4. Complete the request and leave a review
5. Check the leaderboard!

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | User login | ❌ |

### Request Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/requests` | Get all open requests | ❌ |
| POST | `/api/requests` | Create new request | ✅ |
| PUT | `/api/requests/:id/accept` | Accept a request | ✅ |
| PUT | `/api/requests/:id/complete` | Mark request as completed | ✅ |
| GET | `/api/requests/all` | Get all user's requests | ✅ |

### Reviews & Leaderboard

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/reviews` | Submit a review | ✅ |
| GET | `/api/users/leaderboard` | Get top 10 users | ❌ |

### Example API Usage

**Register a new user:**
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "vitEmail": "john.doe@vit.ac.in",
    "password": "password123"
  }'
```

**Create a help request:**
```bash
curl -X POST http://localhost:5001/api/requests \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Help with React Hooks",
    "description": "Need assistance understanding useEffect",
    "isUrgent": false
  }'
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fullName TEXT NOT NULL,
  vitEmail TEXT UNIQUE NOT NULL,
  passwordHash TEXT NOT NULL,
  averageRating DECIMAL(3,2) DEFAULT 0.0,
  totalPoints INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Help Requests Table
```sql
CREATE TABLE help_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Open',
  isUrgent BOOLEAN NOT NULL DEFAULT false,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  requesterId INTEGER NOT NULL,
  helperId INTEGER,
  FOREIGN KEY (requesterId) REFERENCES users(id),
  FOREIGN KEY (helperId) REFERENCES users(id)
);
```

### Reviews Table
```sql
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  rating INTEGER NOT NULL,
  comment TEXT,
  requestId INTEGER NOT NULL,
  reviewerId INTEGER NOT NULL,
  revieweeId INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (requestId) REFERENCES help_requests(id),
  FOREIGN KEY (reviewerId) REFERENCES users(id),
  FOREIGN KEY (revieweeId) REFERENCES users(id)
);
```

## 🎨 Design System

### Campus Rush Color Palette
```css
:root {
  --primary-text: #2D3748;    /* Dark gray for text */
  --accent: #F6AD55;          /* Orange for CTAs */
  --background: #F7FAFC;      /* Light gray background */
  --surface: #FFFFFF;         /* White for cards */
  --border: #E2E8F0;          /* Light border color */
  --success: #48BB78;         /* Green for success */
  --urgent: #E53E3E;          /* Red for urgent items */
  --error: #F56565;           /* Red for errors */
  --warning: #ED8936;         /* Orange for warnings */
}
```

### Component Guidelines
- **Cards**: Use `--surface` background with `--border` for consistency
- **Buttons**: Primary buttons use `--accent`, secondary use `--border`
- **Status Badges**: Color-coded based on request status
- **Typography**: Use `--primary-text` for readability

## 🧪 Testing

### Manual Testing Workflow

1. **User Registration & Authentication**
   - Register with VIT email format
   - Login with correct credentials
   - Verify JWT token storage

2. **Request Management**
   - Create help requests (urgent and normal)
   - View requests on dashboard
   - Accept requests as different user

3. **Completion & Review Flow**
   - Mark requests as completed
   - Submit reviews with ratings
   - Verify points and rating updates

4. **Leaderboard Verification**
   - Check user rankings
   - Verify point calculations
   - Confirm rating averages

### API Testing with Postman

Import the following collection for comprehensive API testing:

```json
{
  "info": { "name": "VIT Community Help API" },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/api/auth/register",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"fullName\": \"Test User\",\n  \"vitEmail\": \"test@vit.ac.in\",\n  \"password\": \"password123\"\n}"
            }
          }
        }
      ]
    }
  ]
}
```

## 🚀 Deployment

### Environment Variables for Production

```bash
# Production .env
NODE_ENV=production
PORT=5001
JWT_SECRET=your_super_secure_production_jwt_secret_minimum_32_characters
DATABASE_URL=path_to_production_database
```

### Build for Production

```bash
# Build frontend
cd frontend
npm run build

# The built files will be in frontend/dist/
```

### Deployment Options

1. **Heroku**: Easy deployment with Git integration
2. **Vercel**: Great for frontend with serverless functions
3. **DigitalOcean**: Full control with droplets
4. **Railway**: Simple deployment for full-stack apps

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style and conventions
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation if needed
- Ensure all tests pass

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- VIT University for inspiration
- React and Node.js communities
- All contributors and testers

## 📞 Support

If you have any questions or need help:

- 📧 Email: your.email@vit.ac.in
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/vit-community-help/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/vit-community-help/discussions)

---

<div align="center">

**Made with ❤️ for the VIT Community**

[⭐ Star this repo](https://github.com/yourusername/vit-community-help) • [🐛 Report Bug](https://github.com/yourusername/vit-community-help/issues) • [✨ Request Feature](https://github.com/yourusername/vit-community-help/issues)

</div>