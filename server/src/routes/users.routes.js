import { Router } from 'express';
import { getAllUsers, getUserById, createUser, updateUser, updateEmail, deleteUser, getUserProfile, getUserStorageUsage, uploadAvatar } from '../controllers/users.controller.js';
import upload from '../middleware/upload.middleware.js';

const router = Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.patch('/:id', updateUser);
router.patch('/:id/email', updateEmail);
router.delete('/:id', deleteUser);
router.get('/:id/profile', getUserProfile);
router.get('/:id/storage', getUserStorageUsage);
router.post('/:id/avatar', upload.single('image'), uploadAvatar);

export default router;
