import api from './axios';

export const getAllPhotos = () => api.get('/photos');
export const getPhotoById = (id) => api.get(`/photos/${id}`);
export const getPhotosByUserId = (userId) => api.get(`/photos/user/${userId}`);
export const uploadPhoto = (formData) => api.post('/photos/upload', formData, {
    headers: {'Content-Type': 'multipart/form-data'},
});
export const updatePhoto = (id, data) => api.patch(`/photos/${id}`, data);
export const deletePhoto = (id) => api.delete(`/photos/${id}`);