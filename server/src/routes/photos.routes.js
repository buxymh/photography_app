import { Router } from 'express';
import upload from '../middleware/upload.middleware.js';
import { getAllPhotos, getPhotoById, uploadPhoto, updatePhoto, deletePhoto, getPhotosByUserId } from '../controllers/photos.controller.js';

const router = Router();

router.get('/', getAllPhotos);
router.get('/user/:userId', getPhotosByUserId);
router.get('/:id', getPhotoById);
router.post('/upload', upload.single('image'), uploadPhoto);
router.patch('/:id', updatePhoto);
router.delete('/:id', deletePhoto);

export default router;
