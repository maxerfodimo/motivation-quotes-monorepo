# Motivation Quotes Monorepo

A full-stack application for managing and displaying motivational quotes, built with Next.js frontend and Express.js backend in a monorepo structure.

## 🏗️ Project Structure

```
motivation-quotes-monorepo/
├── frontend/          # Next.js 15 + React 19 application
├── backend/           # Express.js API server
├── package.json       # Root monorepo configuration
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd motivation-quotes-monorepo
   npm run install:all
   ```

2. **Set up environment variables:**
   
   **Backend (.env):**
   ```bash
   cd backend
   cp env.example .env
   ```
   
   **Frontend (.env.local):**
   ```bash
   cd frontend
   echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
   echo "NEXT_PUBLIC_APP_NAME=Motivation Quotes" >> .env.local
   ```

3. **Start development servers:**
   ```bash
   # From root directory
   npm run dev
   ```
   
   This will start both:
   - Backend: http://localhost:3000
   - Frontend: http://localhost:3001

## 🛠️ Development

### Available Scripts

**Root level:**
- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both frontend and backend
- `npm run test` - Run tests for both frontend and backend
- `npm run install:all` - Install dependencies for all workspaces

**Frontend only:**
- `npm run dev:frontend` - Start frontend development server
- `npm run build:frontend` - Build frontend for production

**Backend only:**
- `npm run dev:backend` - Start backend development server
- `npm run build:backend` - Install backend dependencies

### Database Configuration

The backend supports multiple database types:

1. **Mock Database (Default for development):**
   - No installation required
   - In-memory data storage
   - Perfect for development and testing

2. **MongoDB:**
   - Set `DB_TYPE=mongodb` in backend `.env`
   - Configure `MONGODB_URI` and `MONGODB_DB_NAME`
   - Requires MongoDB installation or MongoDB Atlas account

### API Endpoints

**Public Endpoints:**
- `GET /api/quotes` - Get all quotes
- `GET /api/quotes/random` - Get a random quote
- `GET /api/quotes/:id` - Get quote by ID
- `GET /api/quotes/category/:category` - Get quotes by category
- `GET /api/health` - Health check
- `GET /api/stats` - Database statistics

**Authentication Endpoints:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `DELETE /api/auth/profile` - Delete user profile

**Favorites Endpoints (Protected):**
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites/:quoteId` - Add quote to favorites
- `DELETE /api/favorites/:quoteId` - Remove quote from favorites
- `GET /api/favorites/check/:quoteId` - Check if quote is favorited

## 🎨 Frontend Features

- **Modern UI**: Built with Tailwind CSS for beautiful, responsive design
- **Real-time Data**: Fetches quotes from the backend API
- **Error Handling**: Graceful error states and loading indicators
- **Responsive Design**: Works on desktop, tablet, and mobile
- **TypeScript**: Full type safety with TypeScript

## 🔧 Backend Features

- **Express.js API**: RESTful API with proper error handling
- **Authentication**: JWT-based authentication system
- **Database Abstraction**: Support for multiple database types
- **Security**: Helmet.js for security headers, CORS enabled
- **Logging**: Morgan for HTTP request logging
- **Validation**: Input validation with validator.js

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run frontend tests only
npm run test:frontend

# Run backend tests only
npm run test:backend
```

## 📦 Production Build

```bash
# Build both frontend and backend
npm run build

# Start production server
npm start
```

## 🔍 Troubleshooting

### Frontend not connecting to backend
1. Ensure backend is running on port 3000
2. Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
3. Verify CORS settings in backend

### Database connection issues
1. For MongoDB: Check connection string and network access
2. For mock database: No additional setup required
3. Check backend logs for specific error messages

### Port conflicts
- Backend runs on port 3000 by default
- Frontend runs on port 3001 by default
- Update ports in respective `.env` files if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

Max Erfodimo

---

**Happy coding! 💪✨** 