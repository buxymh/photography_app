import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";

import SettingInput from "../components/common/SettingInput";
import SettingButton from "../components/common/SettingButton";

import toast from "react-hot-toast";

export default function ChangePassword() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

  useEffect(() => {
    async function loadUser() {
      try {
        const stored = JSON.parse(
          localStorage.getItem("user")
        );

        const response = await api.get(
          `/users/${stored.id}`
        );

        setUser(response.data);
      } catch (err) {
        console.error(err);
      }
    }

    loadUser();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        Loading...
      </div>
    );
  }

function validateForm() {
  const newErrors = {};

  if (!currentPassword.trim()) {
    newErrors.currentPassword = "Current password is required.";
  }

  if (newPassword.length < 8) {
    newErrors.newPassword =
      "Password must contain at least 8 characters.";
  }

  if (currentPassword === newPassword) {
    newErrors.newPassword =
      "New password must be different from the current password.";
  }

  if (newPassword !== confirmPassword) {
    newErrors.confirmPassword =
      "Passwords do not match.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
}

  const isGoogleUser = !!user.google_id;

  async function handleSubmit(e) {
    e.preventDefault();

if (!validateForm()) return;

    setLoading(true);

    const loadingToast = toast.loading(
      "Updating password..."
    );

    try {
await api.patch(`/users/${user.id}/password`, {
  current_password: currentPassword,
  new_password: newPassword,
});

      toast.success("Password updated successfully.", {
        id: loadingToast,
      });

      setCurrentPassword("");
setNewPassword("");
setConfirmPassword("");

navigate("/settings");
    } catch (err) {
          if (err.response?.status === 401) {
    localStorage.clear();
    navigate("/login");
    return;
  }
      toast.error(
        err.response?.data?.error ||
          "Failed to update password.",
        {
          id: loadingToast,
        }
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background px-6 py-12">

      <div className="max-w-xl mx-auto">

        <div className="bg-card border border-line rounded-xl p-8 shadow">

          <h1 className="text-3xl font-bold text-ink">
            Change Password
          </h1>

          <p className="text-muted mt-2 mb-8">
            Update your account password.
          </p>

          {isGoogleUser ? (
            <div className="space-y-5">

              <div className="rounded-xl border border-line bg-background p-6">

                <h2 className="font-semibold text-ink">
                  Google Account
                </h2>

                <p className="text-muted mt-2">
                  Your account uses Google Sign-In.
                  Passwords are managed by Google and
                  cannot be changed from EIDOLENS.
                </p>

              </div>

              <SettingButton
                onClick={() => navigate("/settings")}
              >
                Back
              </SettingButton>

            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <SettingInput
                label="Current Password"
                type="password"
                value={currentPassword}
                error={errors.currentPassword}
onChange={(e) => {
  setCurrentPassword(e.target.value);

  if (errors.currentPassword) {
    setErrors((prev) => ({
      ...prev,
      currentPassword: "",
    }));
  }
}}
              />

              <SettingInput
                label="New Password"
                type="password"
                value={newPassword}
                error={errors.newPassword}
onChange={(e) => {
  setNewPassword(e.target.value);

  if (errors.newPassword) {
    setErrors((prev) => ({
      ...prev,
      newPassword: "",
    }));
  }
}}
              />

              <SettingInput
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                error={errors.confirmPassword}
onChange={(e) => {
  setConfirmPassword(e.target.value);

  if (errors.confirmPassword) {
    setErrors((prev) => ({
      ...prev,
      confirmPassword: "",
    }));
  }
}}
              />

              <div className="flex justify-end gap-3">

                <SettingButton
                  type="button"
                  onClick={() =>
                    navigate("/settings")
                  }
                >
                  Cancel
                </SettingButton>

                <SettingButton
                  disabled={loading}
                  type="submit"
                >
                  {loading
                    ? "Updating..."
                    : "Update Password"}
                </SettingButton>

              </div>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}