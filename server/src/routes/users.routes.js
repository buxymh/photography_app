import { Router } from "express";

import {
  getAllUsers,
  getUserById,
  updateUser,
  updateEmail,
  deleteUser,
  getUserProfile,
  getUserStorageUsage,
  uploadAvatar,
  updatePassword,
} from "../controllers/users.controller.js";

import upload from "../middleware/upload.middleware.js";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { optionalAuth } from "../middleware/optionalAuth.middleware.js";

import {
  validateBody,
} from "../middleware/validate.js";

import {
  updateUserSchema,
  updateEmailSchema,
  updatePasswordSchema,
} from "../validations/user.validation.js";

const router = Router();

router.get("/", getAllUsers);

router.get("/:id", optionalAuth, getUserById);

router.patch(
  "/:id",
  authenticateToken,
  validateBody(updateUserSchema),
  updateUser
);

router.patch(
  "/:id/email",
  authenticateToken,
  validateBody(updateEmailSchema),
  updateEmail
);

router.patch(
  "/:id/password",
  authenticateToken,
  validateBody(updatePasswordSchema),
  updatePassword
);

router.delete(
  "/:id",
  authenticateToken,
  deleteUser
);

router.get(
  "/:id/profile",
  optionalAuth,
  getUserProfile
);

router.get(
  "/:id/storage",
  authenticateToken,
  getUserStorageUsage
);

router.post(
  "/:id/avatar",
  authenticateToken,
  upload.single("image"),
  uploadAvatar
);

export default router;