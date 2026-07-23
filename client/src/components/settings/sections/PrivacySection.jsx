import { useState } from "react";

import { updateUser } from "../../../api/users.api";

import ToggleSwitch from "../../common/ToggleSwitch";
import SettingButton from "../../common/SettingButton";
import SettingSection from "../SettingSection";
import toast from "react-hot-toast";

export default function PrivacySection({
  user,
  setUser,
}) {
  const [isPrivate, setIsPrivate] = useState(user.is_private);
  const [showExif, setShowExif] = useState(user.show_exif_data);
  const [saving, setSaving] = useState(false);

async function handleSave() {
  const loadingToast = toast.loading(
    "Updating privacy settings..."
  );

  setSaving(true);

  try {
    const response = await updateUser(user.id, {
      is_private: isPrivate,
      show_exif_data: showExif,
    });

    setUser(response.data);

    toast.success("Privacy settings updated.", {
      id: loadingToast,
    });
  } catch (error) {
    console.error(error);

    toast.error(
      "Failed to update privacy settings.",
      {
        id: loadingToast,
      }
    );
  } finally {
    setSaving(false);
  }
}

  return (
    <SettingSection
      id="privacy"
      title="Privacy"
      description="Control what other users can see."
    >
      <div className="space-y-8">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-medium text-ink">
              Private Profile
            </h3>

            <p className="text-sm text-muted mt-1">
              Only approved users can view your profile and photos.
            </p>

          </div>

          <ToggleSwitch
            checked={isPrivate}
            onChange={setIsPrivate}
          />

        </div>

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-medium text-ink">
              Show EXIF Data
            </h3>

            <p className="text-sm text-muted mt-1">
              Display camera information publicly on your photos.
            </p>

          </div>

          <ToggleSwitch
            checked={showExif}
            onChange={setShowExif}
          />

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