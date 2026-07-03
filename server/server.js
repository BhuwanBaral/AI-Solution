import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'mongo-sanitize';
import xssClean from 'xss-clean';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(helmet());
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  if (req.body) mongoSanitize(req.body);
  if (req.query) mongoSanitize(req.query);
  if (req.params) mongoSanitize(req.params);
  next();
});
app.use(xssClean());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { success: false, message: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many auth attempts, please try again later.' }
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);
app.use('/api/auth/forgot-password', authLimiter);

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import inquiryRoutes from './routes/inquiry.routes.js';
import solutionRoutes from './routes/solution.routes.js';
import trainingRoutes from './routes/training.routes.js';
import eventRoutes from './routes/event.routes.js';
import industryRoutes from './routes/industry.routes.js';
import articleRoutes from './routes/article.routes.js';
import caseStudyRoutes from './routes/caseStudy.routes.js';
import testimonialRoutes from './routes/testimonial.routes.js';
import galleryRoutes from './routes/gallery.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import captchaRoutes from './routes/captcha.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import quotationRoutes from './routes/quotation.routes.js';
import feedbackRoutes from './routes/feedback.routes.js';

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/solutions', solutionRoutes);
app.use('/api/trainings', trainingRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/industries', industryRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/case-studies', caseStudyRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/captcha', captchaRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/quotations', quotationRoutes);
app.use('/api/feedbacks', feedbackRoutes);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
