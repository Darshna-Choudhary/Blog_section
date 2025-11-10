# Blog Section - Complete Setup Guide

This project consists of a Flask backend and a React frontend for the Career Point University Blog.

## Project Structure

```
Blog_section/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── models/
│   │   └── blog.py
│   ├── routes/
│   │   ├── blog_routes.py
│   │   └── image_routes.py
│   └── uploads/
└── frontend/
    ├── public/
    ├── src/
    └── package.json
```

## Prerequisites

- Python 3.8+
- Node.js 14+
- MongoDB (running on localhost:27017)

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Make sure MongoDB is running on `localhost:27017`

5. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node.js dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open automatically at `http://localhost:3000`

## Quick Start (PowerShell)

Run both servers at once:

### Terminal 1 - Backend:
```powershell
cd backend
python app.py
```

### Terminal 2 - Frontend:
```powershell
cd frontend
npm install
npm start
```

## Features

### Backend API Endpoints

- `GET /blogs` - Get all blogs (with pagination and sorting)
- `GET /blogs/:id` - Get a specific blog
- `POST /blogs` - Create a new blog
- `PUT /blogs/:id` - Update a blog
- `DELETE /blogs/:id` - Delete a blog
- `PATCH /blogs/:id/like` - Like a blog
- `POST /blogs/:id/comments` - Add a comment
- `GET /uploads/:filename` - Serve uploaded images

### Frontend Features

- **Blog List Page**: Display all blogs in card format with pagination
- **Blog Detail Page**: View full blog content with comments
- **Like System**: Like blogs with visual feedback
- **Comments**: Add and view comments on blogs
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Sorting**: Sort by Latest, Oldest, Popular, Most Viewed
- **Tags & Categories**: Filter and organize content

## API Configuration

The frontend is configured to connect to `http://localhost:5000`. If you need to change this:

Edit the `API_BASE_URL` constant in:
- `frontend/src/pages/BlogList.js`
- `frontend/src/pages/BlogDetail.js`
- `frontend/src/components/BlogCard.js`

## Database

MongoDB database: `educative_clone`
Collection: `blogs`

### Blog Schema

```javascript
{
  title: String,
  author: String,
  category: String,
  content: String,
  tags: [String],
  links: [String],
  image_url: String,
  likes: Number,
  views: Number,
  comments: [{
    name: String,
    email: String,
    text: String,
    created_at: Date
  }],
  created_at: Date,
  updated_at: Date
}
```

## Testing

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. You should see the blog list page
4. Click on any blog card to view the full blog
5. Test the like and comment features

## Building for Production

### Backend
The Flask app is ready for production deployment. Consider using:
- Gunicorn for WSGI server
- nginx for reverse proxy
- Environment variables for MongoDB connection

### Frontend
Build the React app:
```bash
cd frontend
npm run build
```

The optimized build will be in the `frontend/build` folder.

## Troubleshooting

### Backend Issues

**Error: ModuleNotFoundError**
- Make sure all dependencies are installed: `pip install -r requirements.txt`

**Error: Connection to MongoDB failed**
- Ensure MongoDB is running on `localhost:27017`
- Check MongoDB service status

### Frontend Issues

**Error: Cannot connect to backend**
- Ensure backend server is running on `http://localhost:5000`
- Check browser console for CORS errors

**Blank page or errors**
- Clear browser cache
- Delete `node_modules` and run `npm install` again
- Check browser console for errors

## Support

For issues or questions, please contact the development team.

---

© 2025 Career Point University. All rights reserved.
