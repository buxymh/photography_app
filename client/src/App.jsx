import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";

import Showcase from "./pages/Showcase";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import Challenges from "./pages/Challenges";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ChangePassword from "./pages/ChangePassword";
import SmoothScroll from "./components/layout/SmoothScroll";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import NotFound from "./pages/NotFound";
import { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

function AppLayout() {
  const location = useLocation();

  return (
    <>
      <Sidebar />

      <main
        className="
          ml-0
          lg:ml-28

          pb-24
          lg:pb-0

          min-h-screen
        "
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  );
}

function AnimatedRoutes() {
  return (
    <Routes>
      {/* Landing & Auth */}
      <Route path="/" element={<Showcase />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route
        path="/change-password"
        element={
          <ProtectedRoute>
            <ChangePassword />
          </ProtectedRoute>
        }
      />

      {/* App */}
      <Route element={<AppLayout />}>

<Route
  path="/explore"
  element={
    <ProtectedRoute>
      <Explore />
    </ProtectedRoute>
  }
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
      <Challenges />
    </ProtectedRoute>
  }
/>
      </Route>

<Route path="*" element={<NotFound />} />

    </Routes>
  );
}

function App() {
  return (
    <SmoothScroll>
    <BrowserRouter>
      <AnimatedRoutes />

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
    </SmoothScroll>
  );
}

export default App;