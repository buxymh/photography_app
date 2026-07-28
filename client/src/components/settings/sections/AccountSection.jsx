import { useNavigate } from "react-router-dom";
import SettingSection from "../SettingSection";
import SettingInput from "../../common/SettingInput";
import SettingButton from "../../common/SettingButton";

export default function AccountSection({
  user,
}) {

  const navigate = useNavigate();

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
  value={user.email ?? ""}
  readOnly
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

{user.google_id ? (
  <SettingButton disabled>
    Managed by Google
  </SettingButton>
) : (
  <SettingButton
    onClick={() => navigate("/change-password")}
  >
    Change Password
  </SettingButton>
)}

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

      </div>
    </SettingSection>
  );
}