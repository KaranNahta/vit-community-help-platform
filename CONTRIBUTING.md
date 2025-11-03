# Contributing to VIT Community Help Platform

Thank you for your interest in contributing to the VIT Community Help Platform! This document provides guidelines and information for contributors.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/vit-community-help.git
   ```
3. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   cd frontend && npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Run database migrations**:
   ```bash
   npm run migrate
   ```

4. **Start development servers**:
   ```bash
   # Terminal 1 - Backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

## 📝 Code Style Guidelines

### Backend (Node.js/Express)
- Use **camelCase** for variables and functions
- Use **PascalCase** for classes and constructors
- Add JSDoc comments for functions
- Use async/await instead of callbacks
- Handle errors properly with try-catch blocks

### Frontend (React)
- Use **functional components** with hooks
- Use **PascalCase** for component names
- Use **camelCase** for props and state variables
- Keep components small and focused
- Use proper prop validation

### General
- Use **2 spaces** for indentation
- Use **semicolons** at the end of statements
- Use **single quotes** for strings
- Keep lines under **100 characters**
- Add meaningful comments for complex logic

## 🧪 Testing Guidelines

### Before Submitting
1. **Test all user workflows**:
   - User registration and login
   - Creating and accepting requests
   - Completing requests and leaving reviews
   - Leaderboard updates

2. **Check API endpoints**:
   - All CRUD operations work correctly
   - Authentication is properly enforced
   - Error handling works as expected

3. **Verify UI/UX**:
   - Responsive design on different screen sizes
   - Loading states and error messages
   - Navigation and user flow

## 📋 Pull Request Process

1. **Update documentation** if needed
2. **Add/update tests** for new features
3. **Ensure all tests pass**
4. **Update the README.md** if necessary
5. **Create a detailed pull request**:

### Pull Request Template
```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Manual testing completed
- [ ] All existing tests pass
- [ ] New tests added (if applicable)

## Screenshots (if applicable)
Add screenshots to help explain your changes.

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors or warnings
```

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Clear description** of the issue
2. **Steps to reproduce** the bug
3. **Expected behavior**
4. **Actual behavior**
5. **Screenshots** (if applicable)
6. **Environment details**:
   - OS and version
   - Browser and version
   - Node.js version

### Bug Report Template
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows 10]
- Browser: [e.g. Chrome 91]
- Node.js: [e.g. 16.14.0]
```

## ✨ Feature Requests

For new features, please:

1. **Check existing issues** to avoid duplicates
2. **Describe the feature** clearly
3. **Explain the use case** and benefits
4. **Provide mockups** or examples if helpful

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Other solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request.
```

## 🏗️ Project Structure

Understanding the codebase:

```
├── controllers/     # Business logic
├── routes/         # API endpoints
├── middleware/     # Custom middleware
├── migrations/     # Database migrations
├── config/         # Configuration files
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── pages/       # Page components
    │   ├── context/     # React context providers
    │   └── index.css    # Global styles
    └── public/         # Static assets
```

## 🎯 Areas for Contribution

We welcome contributions in these areas:

### 🔧 **Backend Improvements**
- API optimization and caching
- Additional authentication methods
- Email notifications
- File upload functionality
- Advanced search and filtering

### 🎨 **Frontend Enhancements**
- Mobile app development
- Accessibility improvements
- Dark mode theme
- Advanced UI components
- Performance optimizations

### 📊 **Features**
- Real-time chat system
- Video call integration
- Advanced analytics dashboard
- Notification system
- Mobile push notifications

### 🧪 **Testing**
- Unit tests for components
- Integration tests for API
- End-to-end testing
- Performance testing
- Security testing

### 📚 **Documentation**
- API documentation improvements
- Tutorial videos
- Code examples
- Deployment guides
- Troubleshooting guides

## 🤝 Community Guidelines

- **Be respectful** and inclusive
- **Help others** learn and grow
- **Provide constructive feedback**
- **Follow the code of conduct**
- **Ask questions** when unsure

## 📞 Getting Help

If you need help:

1. **Check the documentation** first
2. **Search existing issues** on GitHub
3. **Ask in discussions** for general questions
4. **Create an issue** for bugs or feature requests
5. **Contact maintainers** for urgent matters

## 🏆 Recognition

Contributors will be:
- **Listed in the README** acknowledgments
- **Mentioned in release notes** for significant contributions
- **Invited to join** the core team for outstanding contributions

Thank you for contributing to the VIT Community Help Platform! 🎉