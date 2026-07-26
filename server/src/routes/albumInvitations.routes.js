import express from "express";

import {
  sendInvitations,
  getReceivedInvitations,
  acceptInvitation,
  declineInvitation,
} from "../controllers/albumInvitations.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/:id", authenticateToken, sendInvitations);
router.get("/me", authenticateToken, getReceivedInvitations);
router.patch("/:id/accept", authenticateToken, acceptInvitation);
router.patch("/:id/decline", authenticateToken, declineInvitation);

export default router