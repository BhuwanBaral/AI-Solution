import express from 'express';
import { trackPageView, getAnalytics } from '../controllers/analytics.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/track', trackPageView);
router.get('/', protect, authorize('admin', 'editor'), getAnalytics);

export default router;
