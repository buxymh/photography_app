import { Router } from 'express';
import { likePhoto, unlikePhoto, getLikesByPhotoId, checkUserLiked, getLikedPhotosByUserId } from '../controllers/likes.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { optionalAuth } from '../middleware/optionalAuth.middleware.js';

const router = Router();

router.post('/', authenticateToken, likePhoto);
router.delete('/', authenticateToken, unlikePhoto);
router.get('/photo/:photoId', getLikesByPhotoId);
router.get('/check/:photoId', authenticateToken, checkUserLiked);
router.get('/user/:userId', optionalAuth, getLikedPhotosByUserId);
//router.get('/user/me', authenticateToken, getLikedPhotosByUserId);

export default router;