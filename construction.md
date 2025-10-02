# Portfolio Website Construction Document

## Project Overview

A modern, hacker-style portfolio website built with React, ExpressJS, MongoDB, and Node.js. The website will showcase projects with rich media support and include an admin panel for content management.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: ExpressJS + Node.js
- **Database**: MongoDB
- **Storage**: AWS S3
- **Deployment**:
  - Frontend: Netlify
  - Backend: Render

## Project Rules

### 1. Folder Structure Requirements

- Every folder MUST contain an `instruction.md` file
- Clear separation between client, server, and database components
- Environment variables separated into client and server files

### 2. Code Organization

- Follow consistent naming conventions
- Implement proper error handling
- Use TypeScript for type safety
- Follow RESTful API design principles

### 3. Security

- Implement proper authentication for admin routes
- Sanitize all user inputs
- Use environment variables for sensitive data
- Implement CORS properly

### 4. Performance

- Optimize images and media files
- Implement lazy loading
- Use proper caching strategies
- Minimize bundle sizes

## Validation Rules

### 1. Code Quality Checks

Before any commit, ensure:

- [ ] All functions have proper error handling
- [ ] Input validation is implemented
- [ ] Code follows established naming conventions
- [ ] No console.log statements in production code
- [ ] All environment variables are properly configured

### 2. Functionality Validation

Before deployment, verify:

- [ ] Server starts without errors
- [ ] Database connection is established
- [ ] All API endpoints return expected responses
- [ ] Frontend builds successfully
- [ ] All routes are accessible
- [ ] Error handling works correctly

### 3. Security Validation

Before any release, confirm:

- [ ] No sensitive data in code
- [ ] Authentication is properly implemented
- [ ] Input sanitization is working
- [ ] CORS is configured correctly
- [ ] Rate limiting is active

### 4. Performance Validation

Before production, test:

- [ ] Page load times are acceptable
- [ ] API response times are under 500ms
- [ ] Database queries are optimized
- [ ] Images are compressed
- [ ] Bundle sizes are minimized

### 5. Documentation Validation

Before merging, ensure:

- [ ] All new features are documented
- [ ] instruction.md files are updated
- [ ] API documentation is current
- [ ] README files are accurate
- [ ] Code comments are helpful

## Folder Structure

```
portfolio/
├── client/                 # React frontend
│   ├── instruction.md
│   ├── .env
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   └── public/
├── server/                 # Express backend
│   ├── instruction.md
│   ├── .env
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── utils/
│   ├── db/                 # Database related files
│   │   ├── instruction.md
│   │   ├── schemas/
│   │   ├── migrations/
│   │   ├── seeds/
│   │   └── indexes/
│   └── uploads/
└── construction.md         # This file
```

## Pages & Features

### Pages

1. **Home Page** (`/`)

   - Hero section with introduction
   - Featured projects preview
   - Skills showcase
   - Contact information

2. **Projects Page** (`/projects`)

   - Grid/list view of all projects
   - Filtering and search functionality
   - Pagination

3. **Single Project Page** (`/projects/:id`)

   - Detailed project information
   - Media gallery (images, videos, code snippets)
   - Live demo links
   - GitHub repository links

4. **Admin Page** (`/admin`)
   - Project management (CRUD operations)
   - Media upload interface
   - Project status management
   - Analytics dashboard

### Features

- **Theme Switching**: Dark/Light mode with hacker-style aesthetics
- **Responsive Design**: Mobile-first approach
- **Media Management**: Support for images, videos, and code snippets
- **Search & Filter**: Advanced project filtering
- **SEO Optimization**: Meta tags and structured data

## Database Schema

### Project Model

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  shortDescription: String,
  technologies: [String],
  category: String,
  status: String, // 'published', 'draft', 'archived'
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date,
  media: {
    images: [{
      url: String,
      alt: String,
      caption: String,
      order: Number
    }],
    videos: [{
      url: String,
      thumbnail: String,
      title: String,
      duration: Number
    }],
    codeSnippets: [{
      language: String,
      code: String,
      title: String,
      description: String
    }]
  },
  links: {
    liveDemo: String,
    github: String,
    documentation: String
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  }
}
```

## Environment Variables

### Client (.env)

```
VITE_API_URL=http://localhost:5000/api
VITE_S3_BUCKET_URL=https://your-bucket.s3.amazonaws.com
VITE_APP_NAME=Portfolio
```

### Server (.env)

```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-jwt-secret
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
CORS_ORIGIN=http://localhost:3000
```

## Design Guidelines

### Hacker Style Theme

- **Color Palette**:

  - Primary: Neon green (#00ff00)
  - Secondary: Dark gray (#1a1a1a)
  - Accent: Cyan (#00ffff)
  - Background: Black (#000000)
  - Text: White (#ffffff)

- **Typography**:

  - Headers: Monospace fonts (Fira Code, JetBrains Mono)
  - Body: Clean sans-serif (Inter, Roboto)

- **Visual Elements**:
  - Glitch effects
  - Terminal-style interfaces
  - Flat icons with neon accents
  - Grid-based layouts
  - Subtle animations

## CICD Pipeline

### Frontend (Netlify)

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Environment variables setup
5. Automatic deployments on push to main

### Backend (Render)

1. Connect GitHub repository
2. Build command: `npm install`
3. Start command: `npm start`
4. Environment variables setup
5. Automatic deployments on push to main

## Development Workflow

1. **Setup**: Clone repository and install dependencies
2. **Development**: Use separate terminals for client and server
3. **Database**: Use MongoDB Atlas for production, local MongoDB for development
4. **Testing**: Implement unit and integration tests
5. **Deployment**: Push to main branch triggers automatic deployment

## Security Considerations

- JWT authentication for admin routes
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Secure file upload handling
- Environment variable protection

## Performance Optimization

- Image optimization and compression
- Lazy loading for media
- Code splitting
- CDN usage for static assets
- Database indexing
- Caching strategies

## Future Enhancements

- Blog functionality
- Contact form with email integration
- Analytics integration
- Multi-language support
- Advanced admin features
- API documentation

---

_This document serves as the foundation for the portfolio website development. All team members should follow these guidelines and refer to individual folder instruction.md files for specific implementation details._

# Portfolio Website Construction Document

## Project Overview

A modern, hacker-style portfolio website built with React, ExpressJS, MongoDB, and Node.js. The website will showcase projects with rich media support and include an admin panel for content management.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: ExpressJS + Node.js
- **Database**: MongoDB
- **Storage**: AWS S3
- **Deployment**:
  - Frontend: Netlify
  - Backend: Render

## Project Rules

### 1. Folder Structure Requirements

- Every folder MUST contain an `instruction.md` file
- Clear separation between client, server, and database components
- Environment variables separated into client and server files

### 2. Code Organization

- Follow consistent naming conventions
- Implement proper error handling
- Use TypeScript for type safety
- Follow RESTful API design principles

### 3. Security

- Implement proper authentication for admin routes
- Sanitize all user inputs
- Use environment variables for sensitive data
- Implement CORS properly

### 4. Performance

- Optimize images and media files
- Implement lazy loading
- Use proper caching strategies
- Minimize bundle sizes

## Validation Rules

### 1. Code Quality Checks

Before any commit, ensure:

- [ ] All functions have proper error handling
- [ ] Input validation is implemented
- [ ] Code follows established naming conventions
- [ ] No console.log statements in production code
- [ ] All environment variables are properly configured

### 2. Functionality Validation

Before deployment, verify:

- [ ] Server starts without errors
- [ ] Database connection is established
- [ ] All API endpoints return expected responses
- [ ] Frontend builds successfully
- [ ] All routes are accessible
- [ ] Error handling works correctly

### 3. Security Validation

Before any release, confirm:

- [ ] No sensitive data in code
- [ ] Authentication is properly implemented
- [ ] Input sanitization is working
- [ ] CORS is configured correctly
- [ ] Rate limiting is active

### 4. Performance Validation

Before production, test:

- [ ] Page load times are acceptable
- [ ] API response times are under 500ms
- [ ] Database queries are optimized
- [ ] Images are compressed
- [ ] Bundle sizes are minimized

### 5. Documentation Validation

Before merging, ensure:

- [ ] All new features are documented
- [ ] instruction.md files are updated
- [ ] API documentation is current
- [ ] README files are accurate
- [ ] Code comments are helpful

## Folder Structure

```
portfolio/
├── client/                 # React frontend
│   ├── instruction.md
│   ├── .env
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   └── public/
├── server/                 # Express backend
│   ├── instruction.md
│   ├── .env
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── utils/
│   ├── db/                 # Database related files
│   │   ├── instruction.md
│   │   ├── schemas/
│   │   ├── migrations/
│   │   ├── seeds/
│   │   └── indexes/
│   └── uploads/
└── construction.md         # This file
```

## Pages & Features

### Pages

1. **Home Page** (`/`)

   - Hero section with introduction
   - Featured projects preview
   - Skills showcase
   - Contact information

2. **Projects Page** (`/projects`)

   - Grid/list view of all projects
   - Filtering and search functionality
   - Pagination

3. **Single Project Page** (`/projects/:id`)

   - Detailed project information
   - Media gallery (images, videos, code snippets)
   - Live demo links
   - GitHub repository links

4. **Admin Page** (`/admin`)
   - Project management (CRUD operations)
   - Media upload interface
   - Project status management
   - Analytics dashboard

### Features

- **Theme Switching**: Dark/Light mode with hacker-style aesthetics
- **Responsive Design**: Mobile-first approach
- **Media Management**: Support for images, videos, and code snippets
- **Search & Filter**: Advanced project filtering
- **SEO Optimization**: Meta tags and structured data

## Database Schema

### Project Model

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  shortDescription: String,
  technologies: [String],
  category: String,
  status: String, // 'published', 'draft', 'archived'
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date,
  media: {
    images: [{
      url: String,
      alt: String,
      caption: String,
      order: Number
    }],
    videos: [{
      url: String,
      thumbnail: String,
      title: String,
      duration: Number
    }],
    codeSnippets: [{
      language: String,
      code: String,
      title: String,
      description: String
    }]
  },
  links: {
    liveDemo: String,
    github: String,
    documentation: String
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  }
}
```

## Environment Variables

### Client (.env)

```
VITE_API_URL=http://localhost:5000/api
VITE_S3_BUCKET_URL=https://your-bucket.s3.amazonaws.com
VITE_APP_NAME=Portfolio
```

### Server (.env)

```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-jwt-key-here
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
CORS_ORIGIN=http://localhost:3000
```

## Admin Features

### Authentication

- JWT-based authentication system
- Admin-only access to management features
- Secure login/logout functionality
- Protected routes with role-based access

### Project Management

- Full CRUD operations for projects
- Project status management (draft, published, archived)
- Featured project designation
- Technology tags and categorization
- SEO metadata management
- Project links (live demo, GitHub, documentation)

### Resume Management

- Upload and manage resume files
- Download tracking and analytics
- Version control for resume updates
- Public download endpoint

### API Endpoints

#### Public Endpoints

- `GET /api/projects` - List published projects
- `GET /api/projects/:id` - Get project details
- `GET /api/resume/active` - Get active resume info
- `GET /api/resume/download` - Download resume

#### Admin Endpoints (Protected)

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

## Design Guidelines

### GitHub Light Default Theme

- **Color Palette**:

  - Light Mode:

    - Background: White (#ffffff)
    - Surface: Light gray (#f6f8fa)
    - Border: Light gray (#d0d7de)
    - Text: Dark gray (#24292f)
    - Accent: Blue (#0969da)
    - Success: Green (#1a7f37)
    - Warning: Orange (#9a6700)
    - Danger: Red (#cf222e)

  - Dark Mode:
    - Background: Dark (#0d1117)
    - Surface: Dark gray (#161b22)
    - Border: Dark gray (#30363d)
    - Text: Light (#f0f6fc)
    - Accent: Light blue (#58a6ff)

- **Typography**:

  - Headers: System fonts (SFMono-Regular, JetBrains Mono)
  - Body: System fonts (-apple-system, BlinkMacSystemFont, Segoe UI)

- **Visual Elements**:
  - Clean, modern interface
  - Subtle shadows and borders
  - Smooth transitions and hover effects
  - Card-based layouts
  - Professional color scheme

## CICD Pipeline

### Frontend (Netlify)

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Environment variables setup
5. Automatic deployments on push to main

### Backend (Render)

1. Connect GitHub repository
2. Build command: `npm install`
3. Start command: `npm start`
4. Environment variables setup
5. Automatic deployments on push to main

## Development Workflow

1. **Setup**: Clone repository and install dependencies
2. **Development**: Use separate terminals for client and server
3. **Database**: Use MongoDB Atlas for production, local MongoDB for development
4. **Testing**: Implement unit and integration tests
5. **Deployment**: Push to main branch triggers automatic deployment

## Security Considerations

- JWT authentication for admin routes
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Secure file upload handling
- Environment variable protection

## Performance Optimization

- Image optimization and compression
- Lazy loading for media
- Code splitting
- CDN usage for static assets
- Database indexing
- Caching strategies

## Future Enhancements

- Blog functionality
- Contact form with email integration
- Analytics integration
- Multi-language support
- Advanced admin features
- API documentation

---

_This document serves as the foundation for the portfolio website development. All team members should follow these guidelines and refer to individual folder instruction.md files for specific implementation details._
