import api from "./axios";

export const login = (credentials) => api.post("/auth/login", credentials);

export const register = (data) => api.post("/auth/register", data);

export const verifyEmail = (email, code) => api.post("/auth/verify-email", { email, code });
export const resendVerificationCode = (email) => api.post("/auth/resend-verification", {email});
export const forgotPassword = (email) =>
  api.post("/auth/forgot-password", { email });

export const resetPassword = (email, code, password) =>
  api.post("/auth/reset-password", {
    email,
    code,
    password,
  });
export const googleRegister = (credential) =>
  api.post("/auth/google-register", {
    credential,
  });
export const googleLogin = (credential) =>
  api.post("/auth/google", {
    credential,
  });

export const refresh = () =>
  api.post("/auth/refresh");

export const logout = () =>
  api.post("/auth/logout");

export const logoutAll = () =>
  api.post("/auth/logout-all");

export const restoreSession = () =>
  api.post("/auth/refresh");