import { Router } from 'express';
import { getNotificationsByUserId, markAsRead, markAllAsRead, deleteNotification } from '../controllers/notifications.controller.js';
import { authenticateToken } from "../middleware/auth.middleware.js";


const router = Router();

router.use(authenticateToken);
router.get('/me', getNotificationsByUserId);
router.patch('/:id/read', markAsRead);
router.patch('/user/me/readall', markAllAsRead);
router.delete('/:id', deleteNotification);

export default router;