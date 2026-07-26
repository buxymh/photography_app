import { Router } from 'express';
import { likePhoto, unlikePhoto, getLikesByPhotoId, checkUserLiked, getLikedPhotosByUserId } from '../controllers/likes.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', authenticateToken, likePhoto);
router.delete('/', authenticateToken, unlikePhoto);
router.get('/photo/:photoId', getLikesByPhotoId);
router.get('/check/:photoId', authenticateToken, checkUserLiked);
router.get('/user/me', authenticateToken, getLikedPhotosByUserId);

export default router;