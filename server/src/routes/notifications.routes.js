import { Router } from "express";

import {
  getNotificationsByUserId,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../controllers/notifications.controller.js";

import { authenticateToken } from "../middleware/auth.middleware.js";

import {
  validateParams,
} from "../middleware/validate.js";

import {
  notificationIdSchema,
} from "../validations/notification.validation.js";

const router = Router();

router.use(authenticateToken);

router.get("/me", getNotificationsByUserId);

router.patch(
  "/:id/read",
  validateParams(notificationIdSchema),
  markAsRead
);

router.patch(
  "/user/me/readall",
  markAllAsRead
);

router.delete(
  "/:id",
  validateParams(notificationIdSchema),
  deleteNotification
);

export default router;