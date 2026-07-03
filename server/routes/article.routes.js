import express from 'express';
import { getArticles, getArticle, createArticle, updateArticle, deleteArticle } from '../controllers/article.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.get('/', optionalAuth, getArticles);
router.get('/:slug', optionalAuth, getArticle);

router.use(protect, authorize('admin', 'editor'));
router.post('/', logActivity('Created', 'Article'), createArticle);
router.put('/:id', logActivity('Updated', 'Article'), updateArticle);
router.delete('/:id', logActivity('Deleted', 'Article'), deleteArticle);

export default router;
