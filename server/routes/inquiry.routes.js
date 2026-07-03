import express from 'express';
import { createInquiry, getInquiries, getInquiry, replyToInquiry, updateInquiryStatus, deleteInquiry, bulkDeleteInquiries, exportInquiries } from '../controllers/inquiry.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.post('/', createInquiry);
router.get('/export', protect, authorize('admin', 'editor'), exportInquiries);
router.use(protect);
router.get('/', authorize('admin', 'editor'), getInquiries);
router.get('/:id', authorize('admin', 'editor'), getInquiry);
router.put('/:id/reply', authorize('admin'), logActivity('Replied', 'Inquiry'), replyToInquiry);
router.put('/:id/status', authorize('admin', 'editor'), logActivity('Updated', 'Inquiry'), updateInquiryStatus);
router.delete('/:id', authorize('admin'), logActivity('Deleted', 'Inquiry'), deleteInquiry);
router.post('/bulk-delete', authorize('admin'), logActivity('Bulk Deleted', 'Inquiry'), bulkDeleteInquiries);

export default router;
