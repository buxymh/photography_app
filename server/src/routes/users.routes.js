import { Router } from 'express';
import { getAllUsers, getUserById, updateUser, updateEmail, deleteUser, getUserProfile, getUserStorageUsage, uploadAvatar, updatePassword } from '../controllers/users.controller.js';
import upload from '../middleware/upload.middleware.js';
import { authenticateToken } from "../middleware/auth.middleware.js";
import { optionalAuth } from "../middleware/optionalAuth.middleware.js";

const router = Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
//router.post('/', createUser);
router.patch('/:id', authenticateToken, updateUser);
router.patch('/:id/email', authenticateToken, updateEmail);
router.delete('/:id', authenticateToken, deleteUser);
router.get('/:id/profile', optionalAuth, getUserProfile);
router.get('/:id/storage', authenticateToken, getUserStorageUsage);
router.post('/:id/avatar', authenticateToken, upload.single('image'), uploadAvatar);
router.patch("/:id/password", authenticateToken, updatePassword);

export default router;
