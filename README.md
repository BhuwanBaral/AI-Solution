# AI Solutions

A full-stack AI solutions company platform featuring a modern React frontend, Express.js REST API, MongoDB database, and a comprehensive admin dashboard for content management.

## Overview

AI Solutions is a web platform built for an AI consulting company. It serves as both a public-facing marketing site and an internal content management system. The platform showcases AI services, industry solutions, training programs, events, articles, case studies, and client testimonials — all manageable through a secure admin panel.

**Key Highlights:**
- Public website with solutions, insights, gallery, testimonials, and contact forms
- AI-powered chatbot for visitor engagement
- Admin dashboard with role-based access control (admin, editor, viewer)
- Real-time analytics and inquiry management
- Email notifications and CAPTCHA-protected forms
- Security-first architecture with rate limiting, XSS protection, and input sanitization

## Tech Stack

### Frontend (`/client`)

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| Vite 6 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first CSS framework |
| React Router 6 | Client-side routing |
| Axios | HTTP client |
| Framer Motion | Animations |
| Recharts | Data visualization (admin charts) |
| Swiper | Carousel/slider components |
| React Hook Form | Form handling & validation |
| React Hot Toast | Toast notifications |
| React Helmet Async | SEO meta tags |
| Lucide React | Icon library |

### Backend (`/server`)

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express 4 | Web framework |
| MongoDB | NoSQL database |
| Mongoose 8 | MongoDB ODM |
| JSON Web Token | Authentication |
| Bcrypt.js | Password hashing |
| Nodemailer | Email service |
| Helmet | HTTP security headers |
| Express Rate Limiter | API rate limiting |
| Multer | File upload handling |
| Mongo Sanitize | NoSQL injection prevention |
| XSS-Clean | Cross-site scripting prevention |
| Cookie Parser | Cookie handling |
| UUID | Unique ID generation |

## Features

### Public Website
- **Home** — Hero section, featured solutions, testimonials, and CTA
- **Solutions** — Browse AI services, industry solutions, training programs, and events
- **Insights** — Articles and case studies with rich content
- **Gallery** — Media gallery with lightbox viewing
- **Testimonials** — Client testimonials and reviews
- **Feedback** — Submit feedback with CAPTCHA verification
- **Contact** — Contact form with email notifications
- **Chatbot** — AI-powered chatbot for visitor assistance

### Admin Dashboard (`/admin`)
- **Dashboard** — Overview with analytics charts and recent activity
- **Inquiries** — Manage customer inquiries and quotations
- **Quotations** — Create and track quotations
- **Solutions** — CRUD for services, industry solutions, trainings, and events
- **Articles** — Create and publish blog articles
- **Case Studies** — Manage case study content
- **Testimonials** — Approve and manage client testimonials
- **Gallery** — Upload and organize media
- **Feedbacks** — View and respond to user feedback
- **Users** — Manage admin users and roles
- **Settings** — Application configuration
- **Analytics** — Detailed usage analytics

## Prerequisites

- **Node.js** >= 18.x
- **MongoDB** >= 6.x (local or Atlas)
- **npm** or **yarn**

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd ai-solutions
```

### 2. Server setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory (see [Environment Variables](#environment-variables)).

### 3. Seed the database

```bash
npm run seed
```

This creates an admin user and sample data:
- **Admin login:** `admin@aisolutions.com` / `admin123`
- Sample solutions, articles, case studies, testimonials, gallery items, and inquiries

### 4. Start the backend server

```bash
npm run dev    # Development (with nodemon)
npm start      # Production
```

Server runs on `http://localhost:3000`

### 5. Client setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Environment Variables

Create a `.env` file in the `server/` directory:

```env
# Server
PORT=3000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/ai_solutions

# Authentication
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_SERVICE=gmail
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
FROM_EMAIL=noreply@aisolutions.com
FROM_NAME=AI Solutions

# Client URLs
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5173/admin

# CAPTCHA
CAPTCHA_EXPIRY=120000
```

| Variable | Description |
|---|---|
| `PORT` | Server port number |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `JWT_EXPIRE` | Token expiration duration |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_SERVICE` | Email service provider |
| `SMTP_PORT` | SMTP port (587 for TLS) |
| `SMTP_USER` | Email username |
| `SMTP_PASS` | Email password or app password |
| `FROM_EMAIL` | Sender email address |
| `FROM_NAME` | Sender display name |
| `CLIENT_URL` | Frontend URL (for CORS & email links) |
| `ADMIN_URL` | Admin panel URL |
| `CAPTCHA_EXPIRY` | CAPTCHA token validity in ms |

## Project Structure

```
ai-solutions/
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── chatbot/        # AI Chatbot component
│   │   │   ├── layout/         # Navbar, Footer, AdminLayout
│   │   │   ├── shared/         # Pagination, Modal, Toast, etc.
│   │   │   └── ui/             # Button, Card, Input, Select
│   │   ├── contexts/           # AuthContext, ThemeContext
│   │   ├── config/             # API configuration
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/
│   │   │   ├── admin/          # Admin dashboard pages
│   │   │   └── (public pages)  # Home, Solutions, Insights, etc.
│   │   ├── App.jsx             # Route definitions
│   │   ├── main.jsx            # App entry point
│   │   └── index.css           # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                     # Express.js backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/            # Route handlers
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── solution.controller.js
│   │   ├── article.controller.js
│   │   ├── caseStudy.controller.js
│   │   ├── testimonial.controller.js
│   │   ├── gallery.controller.js
│   │   ├── inquiry.controller.js
│   │   ├── quotation.controller.js
│   │   ├── feedback.controller.js
│   │   ├── dashboard.controller.js
│   │   ├── analytics.controller.js
│   │   └── captcha.controller.js
│   ├── middleware/
│   │   ├── auth.js             # JWT auth & role authorization
│   │   ├── error.js            # Error handling middleware
│   │   ├── upload.js           # Multer file upload config
│   │   └── activityLog.js      # Activity logging
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   ├── Solution.js
│   │   ├── Article.js
│   │   ├── CaseStudy.js
│   │   ├── Testimonial.js
│   │   ├── Gallery.js
│   │   ├── Inquiry.js
│   │   ├── Quotation.js
│   │   ├── Feedback.js
│   │   ├── Analytics.js
│   │   ├── ActivityLog.js
│   │   ├── Captcha.js
│   │   └── Notification.js
│   ├── routes/                 # API route definitions
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── solution.routes.js
│   │   ├── article.routes.js
│   │   ├── caseStudy.routes.js
│   │   ├── testimonial.routes.js
│   │   ├── gallery.routes.js
│   │   ├── inquiry.routes.js
│   │   ├── quotation.routes.js
│   │   ├── feedback.routes.js
│   │   ├── dashboard.routes.js
│   │   ├── analytics.routes.js
│   │   ├── captcha.routes.js
│   │   ├── training.routes.js
│   │   ├── event.routes.js
│   │   └── industry.routes.js
│   ├── services/
│   │   └── email.js            # Nodemailer email service
│   ├── utils/
│   │   ├── seed.js             # Database seeder
│   │   ├── token.js            # JWT token utilities
│   │   ├── captcha.js          # CAPTCHA generation
│   │   └── helpers.js          # Utility functions
│   ├── server.js               # Express app entry point
│   ├── .env                    # Environment variables (not committed)
│   └── package.json
│
├── articles/                   # Article source text files
├── design-system/              # Design system assets
└── README.md
```

## API Routes

All routes are prefixed with `/api/`.

| Route Group | Endpoint | Description |
|---|---|---|
| Auth | `/api/auth/*` | Register, login, logout, forgot/reset password |
| Users | `/api/users/*` | User CRUD, profile management |
| Solutions | `/api/solutions/*` | Services, industries, trainings, events |
| Articles | `/api/articles/*` | Blog articles CRUD |
| Case Studies | `/api/case-studies/*` | Case studies CRUD |
| Testimonials | `/api/testimonials/*` | Client testimonials |
| Gallery | `/api/gallery/*` | Media uploads and management |
| Inquiries | `/api/inquiries/*` | Customer inquiries |
| Quotations | `/api/quotations/*` | Quotation management |
| Feedbacks | `/api/feedbacks/*` | User feedback |
| Dashboard | `/api/dashboard/*` | Admin dashboard data |
| Analytics | `/api/analytics/*` | Usage analytics |
| Captcha | `/api/captcha/*` | CAPTCHA generation/verification |
| Health | `/api/health` | Server health check |

## Scripts

### Server

| Command | Description |
|---|---|
| `npm run dev` | Start development server with nodemon |
| `npm start` | Start production server |
| `npm run seed` | Seed database with sample data |

### Client

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Security Features

- **Helmet** — Sets secure HTTP headers
- **Rate Limiting** — General API rate limit (200 req/15min) and stricter auth rate limit (10 req/15min)
- **XSS Protection** — Input sanitization via `xss-clean`
- **NoSQL Injection Prevention** — MongoDB sanitization via `mongo-sanitize`
- **JWT Authentication** — Stateless token-based auth with HTTP-only cookies
- **Role-Based Access** — Admin, editor, and viewer roles with route-level authorization
- **Password Hashing** — Bcrypt with 12 salt rounds
- **CAPTCHA** — CAPTCHA verification on sensitive forms
- **CORS** — Configured for specific origin with credentials support
- **File Upload Validation** — Type and size filtering on uploads

## Default Credentials

After running `npm run seed`:

| Role | Email | Password |
|---|---|---|
| Admin | admin@aisolutions.com | admin123 |

> **Note:** Change the default password immediately in production.

## License

This project is proprietary software. All rights reserved.
