import express from "express";

import {
  sendInvitations,
  getReceivedInvitations,
  acceptInvitation,
  declineInvitation,
} from "../controllers/albumInvitations.controller.js";

const router = express.Router();

router.post("/:id", sendInvitations);

router.get("/user/:userId", getReceivedInvitations);

router.patch("/:id/accept", acceptInvitation);

router.patch("/:id/decline", declineInvitation);

export default router;