import express from 'express';
import { getSolutions, getSolution, getSolutionById, createSolution, updateSolution, deleteSolution } from '../controllers/solution.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, (req, res, next) => { req.query.category = 'training'; next(); }, getSolutions);
router.get('/:slug', optionalAuth, getSolution);

router.use(protect, authorize('admin', 'editor'));
router.get('/admin/:id', getSolutionById);
router.post('/', (req, res, next) => { req.body.category = 'training'; next(); }, createSolution);
router.put('/:id', updateSolution);
router.delete('/:id', deleteSolution);

export default router;
