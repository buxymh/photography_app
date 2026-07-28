import api from './axios';

export const getAllUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/${id}`);
export const getUserProfile = (id) => api.get(`/users/${id}/profile`);
export const createUser = (data) => api.post(`/users`, data);
export const updateUser = (id, data) => api.patch(`/users/${id}`, data);
export const deactivateUser = (id) => api.delete(`/users/${id}`);
export const updateEmail = (id, data) => api.patch(`/users/${id}/email`, data);
export const getUserStorageUsage = (id) => api.get(`/users/${id}/storage`);
export const uploadAvatar = (id, formData) =>
  api.post(`/users/${id}/avatar`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const updatePassword = (id, data) =>
  api.patch(`/users/${id}/password`, data);