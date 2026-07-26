import { Router } from 'express';
import { getCommentsByPhotoId, createComment, updateComment, deleteComment } from '../controllers/comments.controller.js';
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.get('/photo/:photoId', getCommentsByPhotoId);
router.post('/', authenticateToken, createComment);
router.patch('/:id', authenticateToken, updateComment);
router.delete('/:id', authenticateToken, deleteComment);

export default router;