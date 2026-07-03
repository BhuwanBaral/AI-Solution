import express from 'express';
import { submitFeedback, getFeedbackBySolution, getAllFeedbacks, updateFeedbackStatus, deleteFeedback } from '../controllers/feedback.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.post('/', submitFeedback);
router.get('/solution/:slug', getFeedbackBySolution);
router.use(protect);
router.get('/', authorize('admin', 'editor'), getAllFeedbacks);
router.put('/:id/status', authorize('admin'), logActivity('Updated', 'Feedback'), updateFeedbackStatus);
router.delete('/:id', authorize('admin'), logActivity('Deleted', 'Feedback'), deleteFeedback);

export default router;
