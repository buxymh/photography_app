import { Router } from 'express';
import { getCommentsByPhotoId, createComment, updateComment, deleteComment } from '../controllers/comments.controller.js';

const router = Router();

router.get('/photo/:photoId', getCommentsByPhotoId);
router.post('/', createComment);
router.patch('/:id', updateComment);
router.delete('/:id', deleteComment);

export default router;