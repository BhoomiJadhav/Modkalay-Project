# Modakalay Website

Interactive, responsive website for **Modakalay** — artisan modaks, viral social media videos, and hands-on workshops.

## Features

- **Public site**: Hero, About, Modak Menu, Viral Videos, Upcoming Workshops, Gallery
- **GSAP animations**: Scroll-triggered reveals, hero timeline, floating elements, modal animations
- **Email popup**: First-visit subscription for workshop notifications (stored in MongoDB)
- **Admin dashboard**: Manage workshops, menu, videos, gallery images, and view/export subscribers
- **MongoDB backend**: REST API with JWT admin authentication

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React, Vite, Tailwind CSS, GSAP     |
| Backend  | Node.js, Express, Mongoose          |
| Database | MongoDB (use MongoDB Compass)       |

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or MongoDB Atlas
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional, for viewing data)

## Setup

### 1. Start MongoDB

Ensure MongoDB is running on `mongodb://127.0.0.1:27017`. Open MongoDB Compass and connect to the same URI.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

API runs at **http://localhost:8000**

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Site runs at **http://localhost:5173**

## Default Admin Login

| Field    | Value                 |
|----------|-----------------------|
| URL      | http://localhost:5173/admin |
| Email    | admin@modakalay.com   |
| Password | admin123              |

## MongoDB Collections (Compass)

After seeding, you'll see these in the `modakalay` database:

- `admins` — Admin users
- `workshops` — Workshop events
- `menuitems` — Modak menu
- `videos` — Social media videos
- `galleryimages` — Gallery photos
- `subscribers` — Email notification list

## API Endpoints

| Method | Endpoint                    | Auth  | Description              |
|--------|-----------------------------|-------|--------------------------|
| GET    | `/api/workshops`            | No    | List active workshops    |
| POST   | `/api/workshops`            | Yes   | Create workshop          |
| DELETE | `/api/workshops/:id`        | Yes   | Delete workshop          |
| GET    | `/api/menu`                 | No    | List menu items          |
| POST   | `/api/menu`                 | Yes   | Add menu item            |
| GET    | `/api/videos`               | No    | List videos              |
| POST   | `/api/videos`               | Yes   | Add video                |
| POST   | `/api/subscribers/subscribe`| No    | Subscribe email          |
| GET    | `/api/subscribers`          | Yes   | List subscribers         |
| POST   | `/api/auth/login`           | No    | Admin login              |

## Project Structure

```
modak website/
├── backend/          # Express API + MongoDB models
├── frontend/         # React + GSAP public site + admin
└── README.md
```
