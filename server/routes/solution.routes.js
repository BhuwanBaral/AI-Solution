import express from 'express';
import { getSolutions, getSolution, getSolutionById, createSolution, updateSolution, deleteSolution } from '../controllers/solution.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.get('/', optionalAuth, getSolutions);
router.get('/:slug', optionalAuth, getSolution);

router.use(protect, authorize('admin', 'editor'));
router.get('/admin/:id', getSolutionById);
router.post('/', logActivity('Created', 'Solution'), createSolution);
router.put('/:id', logActivity('Updated', 'Solution'), updateSolution);
router.delete('/:id', logActivity('Deleted', 'Solution'), deleteSolution);

export default router;
