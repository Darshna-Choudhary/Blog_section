# Career Point University - Blog Frontend

A modern, responsive React application for displaying blog posts from Career Point University.

## Features

- 📱 Fully responsive design
- 🎨 Modern UI matching the university's branding
- 📄 Blog list page with pagination
- 📖 Detailed blog view with comments
- ❤️ Like and comment functionality
- 🏷️ Tags and categories
- 🔍 Sorting options (Latest, Oldest, Popular, Most Viewed)
- ⚡ Fast and optimized performance

## Tech Stack

- **React** 18.2.0
- **React Router** 6.20.0
- **Axios** for API calls
- **Font Awesome** for icons
- **CSS3** for styling

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   ├── BlogCard.js
│   │   └── BlogCard.css
│   ├── pages/
│   │   ├── BlogList.js
│   │   ├── BlogList.css
│   │   ├── BlogDetail.js
│   │   └── BlogDetail.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## API Configuration

The application connects to the backend API at `http://localhost:5000`. Make sure your backend server is running before starting the frontend.

### API Endpoints Used

- `GET /blogs` - Get all blogs with pagination and sorting
- `GET /blogs/:id` - Get a specific blog
- `PATCH /blogs/:id/like` - Like a blog
- `POST /blogs/:id/comments` - Add a comment to a blog

## Pages

### 1. Blog List Page (`/`)
- Displays all blogs in a card grid layout
- Pagination support
- Sorting options
- Sidebar with recent blogs and tags

### 2. Blog Detail Page (`/blog/:id`)
- Full blog content
- Like button
- Comments section
- Related blogs in sidebar
- Tags display

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## Styling

The application uses custom CSS with:
- Responsive design (mobile, tablet, desktop)
- Career Point University brand colors
- Modern card-based layouts
- Smooth animations and transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

© 2025 Career Point University. All rights reserved.
