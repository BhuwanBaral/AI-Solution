import express from 'express';
import { getTestimonials, getTestimonial, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonial.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.get('/', optionalAuth, getTestimonials);
router.get('/:id', getTestimonial);

router.use(protect, authorize('admin'));
router.post('/', logActivity('Created', 'Testimonial'), createTestimonial);
router.put('/:id', logActivity('Updated', 'Testimonial'), updateTestimonial);
router.delete('/:id', logActivity('Deleted', 'Testimonial'), deleteTestimonial);

export default router;
