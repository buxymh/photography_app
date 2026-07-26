import { Router } from 'express';
import { createAlbum, updateAlbum, deleteAlbum, getAlbumsByUserId, getAlbumById, addPhotoToAlbum, removePhotoFromAlbum, removeMember } from '../controllers/albums.controller.js';
import {sendInvitations} from "../controllers/albumInvitations.controller.js"
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.post('/', authenticateToken, createAlbum);
router.post('/photo', authenticateToken, addPhotoToAlbum);
router.delete('/photo', removePhotoFromAlbum);
router.get('/user/:userId', getAlbumsByUserId);
router.get('/:id', getAlbumById);
router.patch('/:id', authenticateToken, updateAlbum);
router.delete('/:id', authenticateToken, deleteAlbum);
router.post('/:id/invite', sendInvitations);
router.delete('/:id/remove/:userId', authenticateToken, removeMember);

export default router;