import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import * as authApi from "../api/auth.api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser =
      localStorage.getItem("user");

    return storedUser
      ? JSON.parse(storedUser)
      : null;
  });

  const [loadingAuth, setLoadingAuth] =
    useState(true);

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const completeLogin = (
    accessToken,
    user
  ) => {
    localStorage.setItem(
      "token",
      accessToken
    );

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    setUser(user);
  };

  useEffect(() => {
    async function restore() {
      try {

  const token = localStorage.getItem("token");

  if (!token) {
    setLoadingAuth(false);
    return;
  }

        const response = await authApi.restoreSession();

        const {
          accessToken,
          user,
        } = response.data;

        completeLogin(
          accessToken,
          user
        );
      } catch (err) {
        localStorage.removeItem(
          "token"
        );
        localStorage.removeItem(
          "user"
        );
console.log(err);
        setUser(null);
      } finally {
        setLoadingAuth(false);
      }
    }

    restore();
  }, []);

  const login = async (
    email,
    password
  ) => {
    const response =
      await authApi.login({
        email,
        password,
      });

    const {
      accessToken,
      user,
    } = response.data;

    completeLogin(
      accessToken,
      user
    );

    return user;
  };

  const register = async (data) => {
    const response =
      await authApi.register(data);

    return response.data;
  };

  const registerWithGoogle =
    async (credential) => {
      const response =
        await authApi.googleRegister(
          credential
        );

      const {
        accessToken,
        user,
      } = response.data;

      completeLogin(
        accessToken,
        user
      );

      return user;
    };

  const loginWithGoogle =
    async (credential) => {
      const response =
        await authApi.googleLogin(
          credential
        );

      const {
        accessToken,
        user,
      } = response.data;

      completeLogin(
        accessToken,
        user
      );

      return user;
    };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error(err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  const logoutAll = async () => {
    try {
      await authApi.logoutAll();
    } catch (err) {
      console.error(err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  if (loadingAuth) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loadingAuth,
        login,
        register,
        logout,
        logoutAll,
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