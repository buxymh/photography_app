import api from './axios';

export const likePhoto = (data) => api.post ('/likes', data);
export const unlikePhoto = (data) => api.delete('/likes', {data});
export const getLikesByPhotoId = (photoId) => api.get(`/likes/photo/${photoId}`);
export const checkUserLiked = (userId, photoId) => api.get(`/likes/check/${photoId}/${userId}`);
export const getLikedPhotosByUserId = (userId) => api.get(`/likes/user/${userId}`);