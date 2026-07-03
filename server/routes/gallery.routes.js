import express from 'express';
import { getGalleryItems, getGalleryItem, createGalleryItem, updateGalleryItem, deleteGalleryItem } from '../controllers/gallery.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.get('/', optionalAuth, getGalleryItems);
router.get('/:id', getGalleryItem);

router.use(protect, authorize('admin'));
router.post('/', logActivity('Created', 'Gallery'), createGalleryItem);
router.put('/:id', logActivity('Updated', 'Gallery'), updateGalleryItem);
router.delete('/:id', logActivity('Deleted', 'Gallery'), deleteGalleryItem);

export default router;
