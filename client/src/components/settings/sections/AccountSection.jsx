import { useState } from "react";

import { updateEmail } from "../../../api/users.api";

import SettingSection from "../SettingSection";

import SettingInput from "../../common/SettingInput";
import SettingButton from "../../common/SettingButton";
import toast from "react-hot-toast";

export default function AccountSection({
  user,
  setUser,
}) {
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);

async function handleSave() {
  const loadingToast = toast.loading("Updating email...");

  setSaving(true);

  try {
    const response = await updateEmail(user.id, {
      email,
    });

    setUser(response.data);

    toast.success("Email updated successfully.", {
      id: loadingToast,
    });
  } catch (error) {
    console.error(error);

    toast.error("Failed to update email.", {
      id: loadingToast,
    });
  } finally {
    setSaving(false);
  }
}

  return (
    <SettingSection
      id="account"
      title="Account & Security"
      description="Manage your login and account security."
    >
      <div className="space-y-8">

        {/* Email */}

        <div>

          <SettingInput
            label="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="mt-3 flex items-center gap-2 text-sm">

            {user.email_verified ? (
              <>
                <span className="text-green-600">●</span>
                <span className="text-green-600">
                  Verified
                </span>
              </>
            ) : (
              <>
                <span className="text-yellow-600">●</span>
                <span className="text-yellow-600">
                  Not verified
                </span>
              </>
            )}

          </div>

        </div>

        {/* Password */}

        <div className="flex items-center justify-between rounded-xl border border-line p-5">

          <div>

            <h3 className="font-semibold text-ink">
              Password
            </h3>

            <p className="text-sm text-muted mt-1">
              ••••••••••••••••
            </p>

          </div>

          <SettingButton disabled>
            Change Password
          </SettingButton>

        </div>

        {/* Two Factor */}

        <div className="flex items-center justify-between rounded-xl border border-line p-5">

          <div>

            <h3 className="font-semibold text-ink">
              Two-Factor Authentication
            </h3>

            <p className="text-sm text-muted mt-1">
              Coming soon.
            </p>

          </div>

          <SettingButton disabled>
            Enable
          </SettingButton>

        </div>

        <div className="flex justify-end">

<SettingButton
  onClick={handleSave}
  disabled={saving}
>
  {saving ? "Saving..." : "Save Changes"}
</SettingButton>

        </div>

      </div>
    </SettingSection>
  );
}