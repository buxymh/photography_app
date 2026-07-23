import api from './axios';

export const getNotificationsByUserId = (userId) => api.get(`/notifications/user/${userId}`);
export const markAsRead = (id) => api.patch(`/notifications/${id}/read`);
export const markAllAsRead = (userId) => api.patch(`/notifications/user/${userId}/readall`);
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);
export const getAlbumInvitations = (userId) =>
  api.get(`/album-invitations/user/${userId}`);

export const acceptInvitation = (invitationId) =>
  api.patch(
    `/album-invitations/${invitationId}/accept`
  );

export const declineInvitation = (invitationId) =>
  api.patch(
    `/album-invitations/${invitationId}/decline`
  );