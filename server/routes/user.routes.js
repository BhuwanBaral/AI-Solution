import express from 'express';
import { getUsers, getUser, createUser, updateUser, deleteUser } from '../controllers/user.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { logActivity } from '../middleware/activityLog.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.route('/').get(getUsers).post(logActivity('Created', 'User'), createUser);
router.route('/:id').get(getUser).put(logActivity('Updated', 'User'), updateUser).delete(logActivity('Deleted', 'User'), deleteUser);

export default router;
