import { Router } from "express";

import {
  createAlbum,
  updateAlbum,
  deleteAlbum,
  getAlbumsByUserId,
  getAlbumById,
  addPhotoToAlbum,
  removePhotoFromAlbum,
  removeMember,
} from "../controllers/albums.controller.js";

import { sendInvitations } from "../controllers/albumInvitations.controller.js";
import { optionalAuth } from "../middleware/optionalAuth.middleware.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

import {
  validateBody,
  validateParams,
} from "../middleware/validate.js";

import {
  createAlbumSchema,
  updateAlbumSchema,
  addPhotoToAlbumSchema,
  removePhotoFromAlbumSchema,
  inviteMembersSchema,
  albumIdSchema,
  userAlbumsSchema,
  removeMemberSchema,
} from "../validations/album.validation.js";

const router = Router();

router.post(
  "/",
  authenticateToken,
  validateBody(createAlbumSchema),
  createAlbum
);

router.post(
  "/photo",
  authenticateToken,
  validateBody(addPhotoToAlbumSchema),
  addPhotoToAlbum
);

router.delete(
  "/photo",
  authenticateToken,
  validateBody(removePhotoFromAlbumSchema),
  removePhotoFromAlbum
);

router.get(
  "/user/:userId",
  optionalAuth,
  validateParams(userAlbumsSchema),
  getAlbumsByUserId
);

router.get(
  "/:id",
  optionalAuth,
  validateParams(albumIdSchema),
  getAlbumById
);

router.patch(
  "/:id",
  authenticateToken,
  validateParams(albumIdSchema),
  validateBody(updateAlbumSchema),
  updateAlbum
);

router.delete(
  "/:id",
  authenticateToken,
  validateParams(albumIdSchema),
  deleteAlbum
);

router.post(
  "/:id/invite",
  authenticateToken,
  validateParams(albumIdSchema),
  validateBody(inviteMembersSchema),
  sendInvitations
);

router.delete(
  "/:id/remove/:userId",
  authenticateToken,
  validateParams(removeMemberSchema),
  removeMember
);

export default router;