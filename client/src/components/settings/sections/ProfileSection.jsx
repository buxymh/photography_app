/*
import { useEffect, useState } from "react";

import {
  updateUser,
  uploadAvatar,
} from "../../../api/users.api";

import Avatar from "../../common/Avatar";
import SettingInput from "../../common/SettingInput";
import SettingTextarea from "../../common/SettingTextarea";
import SettingButton from "../../common/SettingButton";
import SettingSection from "../SettingSection";

export default function ProfileSection({
  user,
  setUser,
}) {

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
  if (!user) return;

  setUsername(user.username || "");
  setDisplayName(user.display_name || "");
  setBio(user.bio || "");
  setCity(user.city || "");
  setCountry(user.country || "");
}, [user]);

  async function handleSave() {
    try {
      if (avatarFile) {
        const formData = new FormData();

        formData.append("image", avatarFile);

        await uploadAvatar(user.id, formData);
      }

      const response = await updateUser(user.id, {
        username,
        display_name: displayName,
        bio,
        city,
        country,
      });

      setUser(response.data);

      alert("Profile updated.");
    } catch (error) {
      console.log(error);
    }
  }

  console.log(user);

  return (
    <SettingSection
      id="profile"
      title="Profile"
      description="Manage your public profile."
    >
      <div className="space-y-8">

       // { Avatar }

        <div className="flex items-center gap-6">

          <Avatar
            url={
              avatarFile
                ? URL.createObjectURL(avatarFile)
                : user.avatar_url
            }
            username={user.username}
            size="w-20 h-20"
          />

          <div>

            <label
              className="
                cursor-pointer
                text-primary
                font-medium
              "
            >
              Change avatar

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  setAvatarFile(e.target.files[0])
                }
              />
            </label>

            <p className="text-sm text-muted mt-2">
              JPG, PNG or WEBP.
            </p>

          </div>

        </div>

      //  { Inputs }

        <div className="grid grid-cols-2 gap-6">

          <SettingInput
            label="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <SettingInput
            label="Display name"
            value={displayName}
            onChange={(e) =>
              setDisplayName(e.target.value)
            }
          />

        </div>

        <SettingTextarea
          label="Bio"
          value={bio}
          onChange={(e) =>
            setBio(e.target.value)
          }
        />

        <div className="grid grid-cols-2 gap-6">

          <SettingInput
            label="City"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          />

          <SettingInput
            label="Country"
            value={country}
            onChange={(e) =>
              setCountry(e.target.value)
            }
          />

        </div>

        <div className="flex justify-end">

          <SettingButton onClick={handleSave}>
            Save Changes
          </SettingButton>

        </div>

      </div>
    </SettingSection>
  );
}
*/

import { useState } from "react";

import {
  updateUser,
  uploadAvatar,
} from "../../../api/users.api";

import Avatar from "../../common/Avatar";
import SettingInput from "../../common/SettingInput";
import SettingTextarea from "../../common/SettingTextarea";
import SettingButton from "../../common/SettingButton";

import SettingSection from "../SettingSection";
import toast from "react-hot-toast";

export default function ProfileSection({
  user,
  setUser,
}) {
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    username: user.username ?? "",
    displayName: user.display_name ?? "",
    bio: user.bio ?? "",
    city: user.city ?? "",
    country: user.country ?? "",
  });

async function handleSave() {
  const loadingToast = toast.loading("Updating profile...");

  setSaving(true);

  try {
    if (avatarFile) {
      const formData = new FormData();
      formData.append("image", avatarFile);

      await uploadAvatar(user.id, formData);
    }

    const response = await updateUser(user.id, {
      username: form.username,
      display_name: form.displayName,
      bio: form.bio,
      city: form.city,
      country: form.country,
    });

    setUser(response.data);

    setForm({
      username: response.data.username ?? "",
      displayName: response.data.display_name ?? "",
      bio: response.data.bio ?? "",
      city: response.data.city ?? "",
      country: response.data.country ?? "",
    });

    setAvatarFile(null);

    toast.success("Profile updated successfully.", {
      id: loadingToast,
    });
  } catch (error) {
    console.error(error);

    toast.error("Failed to update profile.", {
      id: loadingToast,
    });
  } finally {
    setSaving(false);
  }
}

  return (
    <SettingSection
      id="profile"
      title="Profile"
      description="Manage your public profile."
    >
      <div className="space-y-8">

        {/* Avatar */}

        <div className="flex items-center gap-6">

          <Avatar
            url={
              avatarFile
                ? URL.createObjectURL(avatarFile)
                : user.avatar_url
            }
            username={user.username}
            size="w-20 h-20"
          />

          <div>

            <label
              className="
                cursor-pointer
                text-primary
                font-medium
              "
            >
              Change avatar

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  setAvatarFile(e.target.files[0])
                }
              />
            </label>

            <p className="text-sm text-muted mt-2">
              JPG, PNG or WEBP.
            </p>

          </div>

        </div>

        {/* Inputs */}

        <div className="grid grid-cols-2 gap-6">

          <SettingInput
            label="Username"
            value={form.username}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                username: e.target.value,
              }))
            }
          />

          <SettingInput
            label="Display name"
            value={form.displayName}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                displayName: e.target.value,
              }))
            }
          />

        </div>

        <SettingTextarea
          label="Bio"
          value={form.bio}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              bio: e.target.value,
            }))
          }
        />

        <div className="grid grid-cols-2 gap-6">

          <SettingInput
            label="City"
            value={form.city}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                city: e.target.value,
              }))
            }
          />

          <SettingInput
            label="Country"
            value={form.country}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                country: e.target.value,
              }))
            }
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