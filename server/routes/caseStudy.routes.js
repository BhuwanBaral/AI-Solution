import express from 'express';
import { getCaseStudies, getCaseStudy, createCaseStudy, updateCaseStudy, deleteCaseStudy } from '../controllers/caseStudy.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.get('/', optionalAuth, getCaseStudies);
router.get('/:slug', optionalAuth, getCaseStudy);

router.use(protect, authorize('admin', 'editor'));
router.post('/', logActivity('Created', 'CaseStudy'), createCaseStudy);
router.put('/:id', logActivity('Updated', 'CaseStudy'), updateCaseStudy);
router.delete('/:id', logActivity('Deleted', 'CaseStudy'), deleteCaseStudy);

export default router;
