# Server Instruction

## Overview

Express.js backend server for the portfolio website with MongoDB integration.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the server directory with the following variables:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
HOST=0.0.0.0

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio
SKIP_DB=false

# JWT Secret (generate a strong secret for production)
JWT_SECRET=your-super-secret-jwt-key-here

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# AWS S3 Configuration (for file uploads)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
```

### 3. Database Setup

- For development: Use local MongoDB or MongoDB Atlas
- Set `SKIP_DB=true` to run without database connection
- Database connection is handled automatically on server start

## Running the Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## API Endpoints

### Public Endpoints

- `GET /api/health` - Health check
- `GET /api/projects` - List published projects
- `GET /api/projects/:id` - Get project details
- `GET /api/resume/active` - Get active resume info
- `GET /api/resume/download` - Download resume

### Admin Endpoints (Require Authentication)

- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Admin registration
- `GET /api/auth/profile` - Get user profile
- `GET /api/projects/admin/all` - List all projects (admin)
- `GET /api/projects/admin/:id` - Get project details (admin)
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/resume` - Upload resume
- `PUT /api/resume/:id` - Update resume
- `DELETE /api/resume/:id` - Delete resume

## Project Structure

```
server/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (create this)
├── src/
│   ├── config/
│   │   └── database.js    # Database connection
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Mongoose models
│   └── routes/           # API routes
└── instruction.md        # This file
```

## Features

- **Authentication**: JWT-based authentication system
- **Authorization**: Role-based access control (admin/user)
- **Database**: MongoDB with Mongoose ODM
- **Error Handling**: Global error handling middleware
- **CORS**: Configurable CORS settings
- **Graceful Shutdown**: Proper server shutdown handling

## Security

- JWT tokens for authentication
- Password hashing (handled in controllers)
- Input validation and sanitization
- CORS protection
- Environment variable protection

## Development Notes

- Server runs on port 5000 by default
- Health check available at `/health`
- All API routes are prefixed with `/api`
- Database connection is optional (set SKIP_DB=true for testing)
- Hot reload enabled in development mode
