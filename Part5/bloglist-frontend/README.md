# Blog List

A full-stack blogging platform where readers and writers share posts, follow each other, and join the conversation through comments.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Available Scripts](#available-scripts)
- [Course Reference](#course-reference)
- [Author](#author)

## Overview

Blog List is a MERN-stack application built as part of the [Full Stack Open](https://fullstackopen.com/) course. It pairs a responsive React + Material UI frontend with an Express + MongoDB backend.

Users can create an account, publish and manage blog posts, like posts, comment on them, build a profile, and follow other writers. The interface includes a dashboard with personal statistics, full-text search across posts and authors, and optimistic UI updates for likes.

## Features

- **Authentication & Accounts** — Register and log in with JWT-based sessions; passwords are hashed with bcrypt.
- **Blog Management** — Create, read, edit, and delete posts; only the author can delete their own post.
- **Per-User Likes** — Like/unlike posts with optimistic updates and accurate counters.
- **Comments** — Add comments, edit or delete your own, with newest-first ordering and cascade deletion when a post is removed.
- **User Profiles** — Avatar, title, bio, location, and website with an edit form restricted to the account owner.
- **Follow System** — Follow and unfollow other writers; browse followers and following lists.
- **Dashboard** — Personal stats for total posts, likes, followers, and following, plus quick post management.
- **Search** — Debounced search across blog title, author, content, and author name/username.
- **Polished UX** — Responsive Material UI layout, loading and empty states, toast notifications, skip-to-content link, and route guards for protected pages.
- **Automated Tests** — Component tests with Vitest + Testing Library and API tests with Supertest + `node:test`.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 6, Material UI 9, React Router 7, Axios |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB Atlas |
| Authentication | JWT (JSON Web Tokens), bcrypt |
| Testing | Vitest, Testing Library, Supertest, `node:test` |
| Tooling | ESLint, Nodemon, cross-env |

## Architecture

```
┌───────────────────────────┐        /api (Vite dev proxy)        ┌───────────────────────────┐
│  React SPA                │ ──────────────────────────────────▶ │  Express API              │
│  Part5/bloglist-frontend  │                                     │  part4/BlogApp_backend    │
│  React Router + MUI       │ ◀────────────────────────────────── │  JWT auth + REST routes   │
└───────────────────────────┘                                     └─────────────┬─────────────┘
                                                                                │ Mongoose
                                                                                ▼
                                                                  ┌───────────────────────────┐
                                                                  │  MongoDB Atlas            │
                                                                  │  blogs · users · comments │
                                                                  └───────────────────────────┘
```

The frontend calls the backend through relative `/api/*` URLs. During development, Vite proxies `/api` requests to `http://localhost:3001`.

## Project Structure

```
Part5/bloglist-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Blog.jsx              # Blog card
│   │   ├── BlogForm.jsx          # Blog creation form
│   │   ├── BlogList.jsx          # Home feed with search
│   │   ├── BlogView.jsx          # Single blog page
│   │   ├── BrandMark.jsx
│   │   ├── CommentSection.jsx    # Comment CRUD
│   │   ├── CreateBlog.jsx
│   │   ├── Dashboard.jsx         # Personal stats & posts
│   │   ├── EditProfileForm.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FollowListDialog.jsx
│   │   ├── LoginForm.jsx
│   │   ├── NavBar.jsx
│   │   ├── Notification.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Togglable.jsx
│   │   ├── UserProfile.jsx
│   │   ├── icons.jsx
│   │   └── index.css
│   ├── services/
│   │   ├── blogs.js              # Blog API client
│   │   ├── comments.js           # Comment API client
│   │   ├── login.js              # Login API client
│   │   └── users.js              # Users, profile, follow, dashboard
│   ├── App.jsx                   # App state and routes
│   ├── main.jsx
│   └── theme.js                  # MUI theme
├── index.html
├── vite.config.js                # Vite + Vitest config, /api proxy
└── package.json
```

The API lives alongside the frontend in the repository:

```
part4/BlogApp_backend/
├── controller/
│   ├── blog.js                   # Blogs, likes, comments on blogs
│   ├── comment.js                # Edit/delete comments
│   ├── login.js                  # Login and JWT issuance
│   ├── testing.js                # Test-only reset route
│   └── user.js                   # Users, profiles, follows, dashboard
├── models/
│   ├── blog.js
│   ├── comment.js
│   └── user.js
├── test/                         # Backend test suite
├── utils/
│   ├── config.js                 # Port & database selection
│   ├── logger.js
│   ├── middleware.js             # Auth, logging, error handling
│   └── search.js
├── app.js
└── index.js
```

## API Reference

Base URL: `http://localhost:3001`

Protected endpoints expect the header `Authorization: Bearer <token>`.

### Auth

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/login` | Log in and receive a JWT | No |

### Users

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/users` | Register a new user | No |
| GET | `/api/users` | List users with their blogs | No |
| GET | `/api/users/:id` | Get a user profile with blogs, followers, and following | No |
| PUT | `/api/users/:id` | Update own profile (`name`, `title`, `bio`, `avatarUrl`, `location`, `website`) | Owner |
| GET | `/api/users/me/dashboard` | Get own profile, posts, and statistics | Yes |
| POST | `/api/users/:id/follow` | Follow a user | Yes |
| DELETE | `/api/users/:id/follow` | Unfollow a user | Yes |

### Blogs

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/blogs` | List blogs; optional `?search=` query | No |
| GET | `/api/blogs/:id` | Get a single blog | No |
| POST | `/api/blogs` | Create a blog (`title` and `url` required) | Yes |
| PUT | `/api/blogs/:id` | Update blog fields | No |
| DELETE | `/api/blogs/:id` | Delete a blog and its comments | Owner |
| POST | `/api/blogs/:id/like` | Toggle like for the current user | Yes |
| GET | `/api/blogs/:id/comments` | List comments for a blog | No |
| POST | `/api/blogs/:id/comments` | Add a comment to a blog | Yes |

### Comments

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| PUT | `/api/comments/:id` | Edit a comment | Owner |
| DELETE | `/api/comments/:id` | Delete a comment | Owner |

## Getting Started

### Prerequisites

- Node.js 18+ (20+ recommended)
- A MongoDB Atlas cluster (or local MongoDB instance)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/sachindra-001/FullStackOpenCourse.git
cd FullStackOpenCourse
```

### 2. Set up the backend

```bash
cd part4/BlogApp_backend
npm install
```

Create a `.env` file in `part4/BlogApp_backend`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bloglist
TEST_MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bloglist_test
PORT=3001
SECRET=replace-with-a-long-random-secret
```

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | Development database connection string |
| `TEST_MONGODB_URI` | Separate database used when `NODE_ENV=test` |
| `PORT` | API port (must match the Vite proxy target, default `3001`) |
| `SECRET` | Secret used to sign and verify JWTs |

Start the API:

```bash
npm run dev
```

The API is available at `http://localhost:3001`.

### 3. Set up the frontend

In a new terminal:

```bash
cd Part5/bloglist-frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` requests to `http://localhost:3001` (see `vite.config.js`).

> Keep `.env` out of version control and never commit database credentials or JWT secrets.

## Testing

### Frontend

```bash
cd Part5/bloglist-frontend
npm test
```

Runs the Vitest suite (jsdom + Testing Library) covering components such as `Blog`, `BlogForm`, `CommentSection`, `Dashboard`, `RegisterForm`, `SearchBar`, and `UserProfile`.

### Backend

```bash
cd part4/BlogApp_backend
npm test
```

Runs the API test suite with `node:test` and Supertest against the database configured in `TEST_MONGODB_URI`, so development data is not affected.

## Available Scripts

### Frontend (`Part5/bloglist-frontend`)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run the Vitest test suite once |
| `npm run lint` | Lint with ESLint |

### Backend (`part4/BlogApp_backend`)

| Command | Description |
|---|---|
| `npm run dev` | Start the API with Nodemon in development mode |
| `npm start` | Start the API in production mode |
| `npm test` | Run the backend test suite |
| `npm run lint` | Lint with ESLint |
| `npm run lint:fix` | Lint and auto-fix issues |

## Course Reference

This project follows the [Full Stack Open](https://fullstackopen.com/) curriculum:

- [Part 4 — Testing Express servers, user administration](https://fullstackopen.com/en/part4)
- [Part 5 — Testing React apps](https://fullstackopen.com/en/part5)

## Author

**Sachindra**

- GitHub: [@sachindra-001](https://github.com/sachindra-001)
- LinkedIn: [linkedin.com/in/sachindra](https://linkedin.com/in/sachindra)
- LeetCode: [leetcode.com/u/sachindravandse](https://leetcode.com/u/sachindravandse/)
