import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <Sidebar />

      <main className="ml-28">
        <Routes>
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
            element={<Profile />}
          />

          <Route
  path="/challenges"
  element={
    <div className="p-10 text-muted">
      Challenges coming soon...
    </div>
  }
/>

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
  path="/profile/:id/upload"
  element={<Profile />}
/>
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
      </main>
    </BrowserRouter>
  );
}

export default App;
