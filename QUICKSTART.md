# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Setup (First Time Only)
Open PowerShell in the `Blog_section` folder and run:
```powershell
.\setup.bat
```
This will install all dependencies for both frontend and backend.

### Step 2: Start the Application
```powershell
.\start.bat
```
This opens two command windows:
- Backend Server (Python/Flask)
- Frontend Server (React)

### Step 3: Open in Browser
- Frontend automatically opens at: **http://localhost:3000**
- Backend API runs at: **http://localhost:5000**

---

## 📋 Prerequisites

Before running setup, make sure you have:
- ✅ **Python 3.8+** installed
- ✅ **Node.js 14+** installed  
- ✅ **MongoDB** running on localhost:27017

### Check Installations
```powershell
python --version
node --version
npm --version
```

---

## 🎯 What You'll See

### Homepage (http://localhost:3000)
```
┌─────────────────────────────────────────────┐
│          Header with Navigation             │
├─────────────────────────────────────────────┤
│                                             │
│  LATEST ARTICLES                  SIDEBAR   │
│  ┌────┐ ┌────┐ ┌────┐            ┌──────┐  │
│  │Card│ │Card│ │Card│            │Sort  │  │
│  └────┘ └────┘ └────┘            └──────┘  │
│  ┌────┐ ┌────┐ ┌────┐            ┌──────┐  │
│  │Card│ │Card│ │Card│            │Recent│  │
│  └────┘ └────┘ └────┘            └──────┘  │
│  ┌────┐ ┌────┐ ┌────┐            ┌──────┐  │
│  │Card│ │Card│ │Card│            │Tags  │  │
│  └────┘ └────┘ └────┘            └──────┘  │
│                                             │
│  [1] [2] [3] [4] [Next]                    │
│                                             │
├─────────────────────────────────────────────┤
│                 Footer                      │
└─────────────────────────────────────────────┘
```

### Blog Detail Page (Click any card)
```
┌─────────────────────────────────────────────┐
│          Header with Navigation             │
├─────────────────────────────────────────────┤
│  Home > Category > Blog Title               │
├─────────────────────────────────────────────┤
│                                             │
│  [CATEGORY BADGE]              SIDEBAR      │
│  Blog Title Here               ┌──────┐    │
│  Posted on Nov 7 | 3 min | ❤ 5 │Recent│    │
│  ┌─────────────────────┐       └──────┘    │
│  │   Featured Image    │       ┌──────┐    │
│  └─────────────────────┘       │Tags  │    │
│                                └──────┘    │
│  Full blog content here...                 │
│  Lorem ipsum dolor sit amet...             │
│                                             │
│  Tags: [AI] [Tech] [CPU]                   │
│  [❤ Like] [Share]                          │
│                                             │
│  Comments (3)                              │
│  ┌─────────────────────────────┐           │
│  │ Add Your Comment           │           │
│  │ [Name]                     │           │
│  │ [Comment Text]             │           │
│  │ [Post Comment]             │           │
│  └─────────────────────────────┘           │
│                                             │
│  Existing comments shown below...          │
│                                             │
├─────────────────────────────────────────────┤
│                 Footer                      │
└─────────────────────────────────────────────┘
```

---

## 🛠️ Manual Start (Alternative)

If you prefer to start servers manually:

### Start Backend
```powershell
cd backend
python app.py
```
Wait for: `Running on http://127.0.0.1:5000`

### Start Frontend (New Terminal)
```powershell
cd frontend
npm start
```
Browser opens automatically to http://localhost:3000

---

## 📱 Test the Features

1. **View Blogs**: See all blogs on homepage
2. **Pagination**: Click page numbers at bottom
3. **Sorting**: Use dropdown in sidebar (Latest, Popular, etc.)
4. **Read Blog**: Click "Read More" on any card
5. **Like**: Click the heart button ❤
6. **Comment**: Fill name and comment, click "Post Comment"
7. **Navigate**: Use breadcrumbs or back button

---

## 🔧 Troubleshooting

### "npm is not recognized"
- Install Node.js from https://nodejs.org/

### "python is not recognized"  
- Install Python from https://www.python.org/

### "Cannot connect to backend"
- Make sure backend is running (python app.py)
- Check MongoDB is running

### "Port 3000 already in use"
- Close other React apps or choose different port
- Press 'Y' when asked to use another port

### "Port 5000 already in use"
- Close other Flask apps
- Or change port in backend/app.py

### Backend errors
- Make sure MongoDB is running
- Check requirements.txt dependencies installed

---

## 🎨 Customization

### Change Colors
Edit CSS files:
- `frontend/src/components/Header.css`
- `frontend/src/pages/BlogList.css`  
- `frontend/src/pages/BlogDetail.css`

### Change API URL
Edit `API_BASE_URL` in:
- `frontend/src/pages/BlogList.js`
- `frontend/src/pages/BlogDetail.js`
- `frontend/src/components/BlogCard.js`

### Add Logo
Place logo image in `frontend/public/assets/logo.png`

---

## 📚 File Structure

```
Blog_section/
│
├── backend/              ← Flask API
│   ├── app.py           ← Start backend server
│   ├── routes/          ← API endpoints
│   └── models/          ← Database models
│
├── frontend/            ← React App
│   ├── src/
│   │   ├── components/  ← Reusable components
│   │   ├── pages/       ← Main pages
│   │   └── App.js       ← Routing
│   └── public/          ← Static files
│
├── setup.bat            ← Run this first!
├── start.bat            ← Then run this!
└── README.md            ← Project documentation
```

---

## 🎓 Learn More

- **React Docs**: https://react.dev
- **Flask Docs**: https://flask.palletsprojects.com
- **MongoDB Docs**: https://www.mongodb.com/docs

---

## ✅ Checklist

- [ ] Installed Python, Node.js, MongoDB
- [ ] Ran `setup.bat`
- [ ] Started MongoDB service
- [ ] Ran `start.bat`
- [ ] Opened http://localhost:3000
- [ ] Tested viewing blogs
- [ ] Tested clicking a blog
- [ ] Tested liking and commenting

---

**Need Help?** Check FRONTEND_SUMMARY.md for detailed technical information.

**Ready to go!** 🚀
