import { Router } from 'express';
import { getNotificationsByUserId, markAsRead, markAllAsRead, deleteNotification } from '../controllers/notifications.controller.js';

const router = Router();

router.get('/user/:userId', getNotificationsByUserId);
router.patch('/user/:id/read', markAsRead);
router.patch('/user/:userId/readall', markAllAsRead);
router.delete('/:id', deleteNotification);

export default router;