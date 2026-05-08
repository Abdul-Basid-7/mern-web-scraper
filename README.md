# MERN Web Scraper Application

A full-stack MERN web scraper application that scrapes top stories from Hacker News and allows users to bookmark stories.

## Features

- User Authentication (JWT)
- Register/Login
- Hacker News Scraper
- Automatic Scraping
- Manual Scraping API
- Bookmark Stories
- Protected Routes
- Pagination
- Responsive UI

---

## Tech Stack

### Frontend
- React
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Cheerio
- Axios

---

## Installation

### Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000
MONGO_URI=YOUR_MONGO_URI
JWT_SECRET=YOUR_SECRET
```

Run Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run Frontend

```bash
npm run dev
```

---

## API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`

### Stories
- GET `/api/stories`
- GET `/api/stories/:id`
- POST `/api/stories/scrape`
- POST `/api/stories/:id/bookmark`

---

## Bonus Features
- Pagination
- Responsive Design
- Bookmark Synchronization
