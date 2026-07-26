import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { Toaster } from "react-hot-toast";

function AppLayout() {
  return (
    <>
      <Sidebar />

      <main className="ml-28">
        <Outlet />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN PAGE (NO SIDEBAR) */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

<Route
  path="/verify-email"
  element={<VerifyEmail />}
/>

<Route
  path="/verify-email"
  element={<VerifyEmail />}
/>

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

<Route
  path="/reset-password"
  element={<ResetPassword />}
/>

        {/* ALL PAGES BELOW HAVE SIDEBAR */}

        <Route element={<AppLayout />}>

          <Route
            path="/"
            element={<Navigate to="/explore" replace />}
          />

          <Route
            path="/explore"
            element={<Explore />}
          />

          <Route
            path="/profile/:userId"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile/:id/upload"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/challenges"
            element={
              <ProtectedRoute>
                <div className="p-10 text-muted">
                  Challenges coming soon...
                </div>
              </ProtectedRoute>
            }
          />

        </Route>

      </Routes>

      <Toaster
        position="bottom-right"
        reverseOrder={false}
        gutter={12}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#F0EEE4",
            color: "#2A2A26",
            border: "1px solid #E3E0D3",
            borderRadius: "16px",
          },
        }}
      />
    </BrowserRouter>
  );
}

export default App;
