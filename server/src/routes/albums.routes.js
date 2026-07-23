import { Router } from 'express';
import { createAlbum, updateAlbum, deleteAlbum, getAlbumsByUserId, getAlbumById, addPhotoToAlbum, removePhotoFromAlbum, inviteMembers, removeMember } from '../controllers/albums.controller.js';

const router = Router();

router.post('/', createAlbum);
router.post('/photo', addPhotoToAlbum);
router.delete('/photo', removePhotoFromAlbum);
router.get('/user/:userId', getAlbumsByUserId);
router.get('/:id', getAlbumById);
router.patch('/:id', updateAlbum);
router.delete('/:id', deleteAlbum);
router.post('/:id/invite', inviteMembers);
router.delete('/:id/remove/:userId', removeMember);

export default router;