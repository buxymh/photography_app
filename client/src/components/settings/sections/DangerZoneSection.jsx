import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";
import { deactivateUser } from "../../../api/users.api";
import { useNavigate } from "react-router-dom";
import SettingSection from "../SettingSection";
import SettingInput from "../../common/SettingInput";
import SettingButton from "../../common/SettingButton";
import ConfirmDialog from "../../common/ConfirmDialog";

export default function DangerZoneSection({ user }) {
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [showFinalConfirm, setShowFinalConfirm] = useState(false);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const isValid = username.trim() === user.username;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  async function handleDeleteAccount() {
    try {
      setLoading(true);

      await deactivateUser(user.id);

      toast.success("Your account has been deactivated.");

      logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.log(error);
      toast.error("Failed to deactivate your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SettingSection
      id="danger-zone"
      title="Danger Zone"
      description="Manage sensitive account actions."
    >
      <div className="space-y-6">

        {/* Logout */}

        <div className="rounded-xl border border-line bg-card p-6">

          <div className="flex items-start justify-between">

            <div>

              <h3 className="text-lg font-semibold text-ink">
                Log Out
              </h3>

              <p className="mt-2 text-sm text-muted max-w-lg">
                Sign out from your account on this device.
              </p>

            </div>

            <SettingButton
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut size={18} />
              Log Out
            </SettingButton>

          </div>

        </div>

        {/* Delete Account */}

        <div className="rounded-xl border border-red-300 bg-red-50 p-6">

          <div className="flex items-start justify-between">

            <div>

              <h3 className="text-lg font-semibold text-red-700">
                Delete Account
              </h3>

              <p className="mt-2 text-sm text-red-600 max-w-lg">
                Permanently deactivate your account and hide your profile.
              </p>

            </div>

            {!showDeleteConfirmation && (

              <SettingButton
                onClick={() =>
                  setShowDeleteConfirmation(true)
                }
                className="
                  bg-red-600
                  hover:bg-red-700
                "
              >
                Delete Account
              </SettingButton>

            )}

          </div>

          <AnimatePresence>

            {showDeleteConfirmation && (

              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="overflow-hidden"
              >

                <div className="mt-6 border-t border-red-200 pt-6">

                  <div className="flex items-start gap-3 mb-5">

                    <AlertTriangle
                      size={22}
                      className="text-red-600 mt-0.5"
                    />

                    <div>

                      <p className="font-medium text-red-700">
                        This action cannot be easily undone.
                      </p>

                      <p className="text-sm text-red-600 mt-1">
                        Type your username to confirm account
                        deletion.
                      </p>

                    </div>

                  </div>

                  <div className="max-w-md">

                    <SettingInput
                      label="Username"
                      placeholder={user.username}
                      value={username}
                      onChange={(e) =>
                        setUsername(e.target.value)
                      }
                    />

                  </div>

                  <div className="flex gap-3 mt-6">

                    <SettingButton
                      onClick={() => {
                        setShowDeleteConfirmation(false);
                        setUsername("");
                      }}
                      variant="secondary"
                    >
                      Cancel
                    </SettingButton>

                    <SettingButton
                      onClick={() => setShowFinalConfirm(true)}
                      disabled={!isValid || loading}
                      className="
                        bg-red-600
                        hover:bg-red-700
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                      "
                    >
                      {loading
                        ? "Deactivating..."
                        : "Delete Account"}
                    </SettingButton>

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

      <ConfirmDialog
        open={showFinalConfirm}
        title="Deactivate your account?"
        message="Your profile and photos will be hidden immediately. Your account will be permanently deleted after 30 days unless you log back in."
        confirmLabel="Deactivate"
        onConfirm={() => {
          setShowFinalConfirm(false);
          handleDeleteAccount();
        }}
        onCancel={() => setShowFinalConfirm(false)}
      />

    </SettingSection>
  );
}