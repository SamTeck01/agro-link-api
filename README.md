# Agro Link API

Backend API for Agro Link - An Agricultural Social Networking Platform

## 🚀 Features

- RESTful API architecture
- Firebase integration (Firestore, Auth, Storage)
- CORS enabled for frontend integration
- Request logging middleware
- Error handling middleware
- Environment-based configuration

## 📁 Project Structure

```
agro-link-api/
├── src/
│   ├── config/          # Configuration files
│   │   └── firebase.js  # Firebase setup
│   ├── controllers/     # Request handlers
│   │   ├── postsController.js
│   │   └── commentsController.js
│   ├── routes/          # API routes
│   │   ├── posts.js
│   │   └── comments.js
│   ├── middleware/      # Custom middleware
│   │   ├── errorHandler.js
│   │   └── logger.js
│   ├── utils/           # Utility functions
│   └── server.js        # Main server file
├── .env                 # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env` and update with your Firebase credentials

3. Start the development server:
```bash
npm run dev
```

4. Start the production server:
```bash
npm start
```

## 📡 API Endpoints

### Health Check
- `GET /health` - Check API status

### Posts
- `POST /api/posts` - Create a new post
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get a single post

### Comments
- `POST /api/comments` - Create a new comment
- `GET /api/comments/:postId` - Get comments for a post

## 🔧 Environment Variables

```env
PORT=3002
NODE_ENV=development
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
FRONTEND_URL=http://localhost:3001
```

## 🧪 Testing

Test the API using curl or Postman:

```bash
# Health check
curl http://localhost:3002/health

# Create a post
curl -X POST http://localhost:3002/api/posts \
  -H "Content-Type: application/json" \
  -d '{"content":"Hello World","userId":"user123"}'

# Get all posts
curl http://localhost:3002/api/posts
```

## 📝 License

ISC
