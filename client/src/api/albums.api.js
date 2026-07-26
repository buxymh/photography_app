import api from './axios';

export const createAlbum = (data) => api.post('/albums', data);
export const getAlbumsByUserId = (userId) => api.get(`/albums/user/${userId}`);
export const getAlbumById = (id) => api.get(`/albums/${id}`);
export const addPhotoToAlbum = (data) => api.post('/albums/photo', data);
export const removePhotoFromAlbum = (data) => api.delete('/albums/photo', {data});
export const updateAlbum = (id, data) => api.patch(`albums/${id}`, data);
export const deleteAlbum = (id) => api.delete(`/albums/${id}`);
export const sendInvitations = (albumId, receivers) => api.post(`/album-invitations/${albumId}`, {receivers});
export const removeMember = (albumId, userId) => api.delete( `/albums/${albumId}/remove/${userId}` );
export const getAlbumInvitations = () =>
  api.get("/album-invitations/me");