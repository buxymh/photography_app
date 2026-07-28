import { Router } from 'express';
import { register, verifyEmail, resendVerificationCode, googleRegister, googleLogin, forgotPassword, resetPassword, login } from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', register);
router.post('/verify-email', verifyEmail);
router.post("/resend-verification", resendVerificationCode);
router.post("/google-register", googleRegister);
router.post("/google", googleLogin);
router.post('/forgot-password', forgotPassword);
router.post("/reset-password", resetPassword);
router.post('/login', login);

export default router;