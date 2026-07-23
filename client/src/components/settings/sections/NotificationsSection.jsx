import { useState } from "react";

import { updateUser } from "../../../api/users.api";

import ToggleSwitch from "../../common/ToggleSwitch";
import SettingButton from "../../common/SettingButton";
import SettingSection from "../SettingSection";
import toast from "react-hot-toast";

export default function NotificationsSection({
  user,
  setUser,
}) {
  const [notifyLikes, setNotifyLikes] = useState(
    user.notify_on_like
  );

  const [notifyComments, setNotifyComments] = useState(
    user.notify_on_comment
  );

  const [saving, setSaving] = useState(false);

async function handleSave() {
  const loadingToast = toast.loading(
    "Updating notification preferences..."
  );

  setSaving(true);

  try {
    const response = await updateUser(user.id, {
      notify_on_like: notifyLikes,
      notify_on_comment: notifyComments,
    });

    setUser(response.data);

    toast.success("Notification preferences updated.", {
      id: loadingToast,
    });
  } catch (error) {
    console.error(error);

    toast.error(
      "Failed to update notification preferences.",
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
      id="notifications"
      title="Notifications"
      description="Choose which activity you want to be notified about."
    >
      <div className="space-y-8">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-medium text-ink">
              Likes
            </h3>

            <p className="text-sm text-muted mt-1">
              Notify me when someone likes one of my photos.
            </p>

          </div>

          <ToggleSwitch
            checked={notifyLikes}
            onChange={setNotifyLikes}
          />

        </div>

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-medium text-ink">
              Comments
            </h3>

            <p className="text-sm text-muted mt-1">
              Notify me when someone comments on my photos.
            </p>

          </div>

          <ToggleSwitch
            checked={notifyComments}
            onChange={setNotifyComments}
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