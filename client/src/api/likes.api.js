import api from './axios';

export const likePhoto = (data) => api.post ('/likes', data);
export const unlikePhoto = (data) => api.delete('/likes', {data});
export const getLikesByPhotoId = (photoId) => api.get(`/likes/photo/${photoId}`);
export const checkUserLiked = (photoId) => api.get(`/likes/check/${photoId}`);
export const getLikedPhotosByUserId = (userId) => api.get(`/likes/user/${userId}`);
//export const getLikedPhotosByUserId = () => api.get(`/likes/user/me`);