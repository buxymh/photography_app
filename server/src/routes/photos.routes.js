import { Router } from "express";

import upload from "../middleware/upload.middleware.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

import {
  validateBody,
  validateParams,
} from "../middleware/validate.js";

import {
  getAllPhotos,
  getPhotoById,
  uploadPhoto,
  updatePhoto,
  deletePhoto,
  getPhotosByUserId,
} from "../controllers/photos.controller.js";

import {
  uploadPhotoSchema,
  updatePhotoSchema,
  photoIdSchema,
  userPhotosSchema,
} from "../validations/photo.validation.js";
import { optionalAuth } from "../middleware/optionalAuth.middleware.js";
import { uploadLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.get(
  "/",
  authenticateToken,
  getAllPhotos
);

router.get(
  "/user/:userId",
  optionalAuth,
  validateParams(userPhotosSchema),
  getPhotosByUserId
);

router.get(
  "/:id",
  optionalAuth,
  validateParams(photoIdSchema),
  getPhotoById
);

router.post(
  "/upload",
  authenticateToken,
  uploadLimiter,
  upload.single("image"),
  validateBody(uploadPhotoSchema),
  uploadPhoto
);

router.patch(
  "/:id",
  authenticateToken,
  validateParams(photoIdSchema),
  validateBody(updatePhotoSchema),
  updatePhoto
);

router.delete(
  "/:id",
  authenticateToken,
  validateParams(photoIdSchema),
  deletePhoto
);

export default router;