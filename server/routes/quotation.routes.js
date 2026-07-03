import express from 'express';
import { createQuotation, getQuotations, getQuotation, replyToQuotation, updateQuotationStatus, deleteQuotation, bulkDeleteQuotations } from '../controllers/quotation.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.post('/', createQuotation);
router.use(protect);
router.get('/', authorize('admin', 'editor'), getQuotations);
router.get('/:id', authorize('admin', 'editor'), getQuotation);
router.put('/:id/reply', authorize('admin'), logActivity('Replied', 'Quotation'), replyToQuotation);
router.put('/:id/status', authorize('admin', 'editor'), logActivity('Updated', 'Quotation'), updateQuotationStatus);
router.delete('/:id', authorize('admin'), logActivity('Deleted', 'Quotation'), deleteQuotation);
router.post('/bulk-delete', authorize('admin'), logActivity('Bulk Deleted', 'Quotation'), bulkDeleteQuotations);

export default router;
