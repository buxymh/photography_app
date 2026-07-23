import { Router } from 'express';
import { likePhoto, unlikePhoto, getLikesByPhotoId, checkUserLiked, getLikedPhotosByUserId } from '../controllers/likes.controller.js';

const router = Router();

router.post('/', likePhoto);
router.delete('/', unlikePhoto);
router.get('/photo/:photoId', getLikesByPhotoId);
router.get('/check/:photoId/:userId', checkUserLiked);
router.get('/user/:userId', getLikedPhotosByUserId);

export default router;