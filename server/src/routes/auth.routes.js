import { Router } from "express";

import {
  register,
  verifyEmail,
  resendVerificationCode,
  googleRegister,
  googleLogin,
  forgotPassword,
  resetPassword,
  login,
} from "../controllers/auth.controller.js";

import {
  validateBody,
} from "../middleware/validate.js";

import {
  registerSchema,
  loginSchema,
  verifyEmailSchema,
  resendVerificationSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validations/auth.validation.js";
import { authLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.use(authLimiter);

router.post(
  "/register",
  validateBody(registerSchema),
  register
);

router.post(
  "/verify-email",
  validateBody(verifyEmailSchema),
  verifyEmail
);

router.post(
  "/resend-verification",
  validateBody(resendVerificationSchema),
  resendVerificationCode
);

router.post(
  "/google-register",
  googleRegister
);

router.post(
  "/google",
  googleLogin
);

router.post(
  "/forgot-password",
  validateBody(forgotPasswordSchema),
  forgotPassword
);

router.post(
  "/reset-password",
  validateBody(resetPasswordSchema),
  resetPassword
);

router.post(
  "/login",
  validateBody(loginSchema),
  login
);

export default router;