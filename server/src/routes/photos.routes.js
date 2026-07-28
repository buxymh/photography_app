import { Router } from 'express';
import upload from '../middleware/upload.middleware.js';
import { getAllPhotos, getPhotoById, uploadPhoto, updatePhoto, deletePhoto, getPhotosByUserId } from '../controllers/photos.controller.js';
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.get('/', authenticateToken, getAllPhotos);
router.get('/user/:userId', getPhotosByUserId);
router.get('/:id', getPhotoById);
router.post('/upload', authenticateToken, upload.single('image'), uploadPhoto);
router.patch('/:id', authenticateToken, updatePhoto);
router.delete('/:id', authenticateToken, deletePhoto);

export default router;
