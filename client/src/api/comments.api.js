import api from './axios';

export const getCommentsByPhotoId = (photoId) => api.get(`/comments/photo/${photoId}`);
export const createComment = (data) => api.post('/comments', data);
export const updateComment = (id, data) => api.patch(`/comments/${id}`, data);
export const deleteComment = (id) => api.delete(`/comments/${id}`);