import { Router } from "express";

import {
  getCommentsByPhotoId,
  createComment,
  updateComment,
  deleteComment,
} from "../controllers/comments.controller.js";

import { authenticateToken } from "../middleware/auth.middleware.js";

import {
  validateBody,
  validateParams,
} from "../middleware/validate.js";

import {
  createCommentSchema,
  updateCommentSchema,
  commentIdSchema,
  photoCommentsSchema,
} from "../validations/comment.validation.js";
import { commentLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.get(
  "/photo/:photoId",
  validateParams(photoCommentsSchema),
  getCommentsByPhotoId
);

router.post(
  "/",
  authenticateToken,
  commentLimiter,
  validateBody(createCommentSchema),
  createComment
);

router.patch(
  "/:id",
  authenticateToken,
  validateParams(commentIdSchema),
  validateBody(updateCommentSchema),
  updateComment
);

router.delete(
  "/:id",
  authenticateToken,
  validateParams(commentIdSchema),
  deleteComment
);

export default router;