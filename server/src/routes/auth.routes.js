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
  refresh,
  logout,
  logoutAll,
} from "../controllers/auth.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.js";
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

router.post(
  "/register",
  authLimiter,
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
  authLimiter,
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
  authLimiter,
  validateBody(loginSchema),
  login
);

router.post(
  "/refresh",
  refresh
);

router.post(
  "/logout",
  logout
);

router.post(
  "/logout-all",
  authenticateToken,
  logoutAll
);

export default router;