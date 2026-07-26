import { createContext, useContext, useState } from "react";
import * as authApi from "../api/auth.api";
import { useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");

  return storedUser
    ? JSON.parse(storedUser)
    : null;
});
useEffect(() => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  } else {
    localStorage.removeItem("user");
  }
}, [user]);

const completeLogin = (token, user) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  setUser(user);
};

const login = async (email, password) => {
  console.log("=== LOGIN START ===");

  const response = await authApi.login({
    email,
    password,
  });

  console.log("Response:", response.data);

  const { token, user } = response.data;

  console.log("Token:", token);
  console.log("User:", user);

  console.log("Before setItem:", localStorage.getItem("token"));

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  console.log("After setItem:", localStorage.getItem("token"));

  setUser(user);

  console.log("=== LOGIN END ===");

  return user;
};

const register = async (data) => {
  const response = await authApi.register(data);

  return response.data;
};

const registerWithGoogle = async (credential) => {
  const response =
    await authApi.googleRegister(
      credential
    );

  const { token, user } = response.data;

  completeLogin(token, user);

  return user;
};

const loginWithGoogle = async (credential) => {
  const response = await authApi.googleLogin(credential);

  const { token, user } = response.data;

completeLogin(token, user);

  return user;
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        completeLogin,
        registerWithGoogle,
        loginWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}