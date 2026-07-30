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
import Select from "react-select";
import { Globe, MapPin } from "lucide-react";
import {
  Country,
  City,
} from "country-state-city";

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
  const countries = Country.getAllCountries().map((country) => ({
  value: country.isoCode,
  label: country.name,
}));

const selectedCountry = countries.find(
  (country) => country.label === form.country
);

const cities = selectedCountry
  ? City.getCitiesOfCountry(selectedCountry.value).map((city) => ({
      value: city.name,
      label: city.name,
    }))
  : [];

const [errors, setErrors] = useState({
  username: "",
  displayName: "",
});
  
function validateForm() {
  const newErrors = {};

  if (!form.username.trim()) {
    newErrors.username = "Username is required.";
  } else if (form.username.length < 3) {
    newErrors.username =
      "Username must be at least 3 characters.";
  } else if (!/^[a-zA-Z0-9._]+$/.test(form.username)) {
    newErrors.username =
      "Only letters, numbers, dots and underscores are allowed.";
  }

  if (!form.displayName.trim()) {
    newErrors.displayName =
      "Display name is required.";
  } else if (form.displayName.length < 2) {
    newErrors.displayName =
      "Display name is too short.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
}

async function handleSave() {

  if (!validateForm()) return;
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

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 46,
    paddingLeft: 32,
    borderRadius: 12,
    backgroundColor: "var(--color-card)",
    borderColor: state.isFocused
      ? "var(--color-primary)"
      : "var(--color-line)",
    boxShadow: "none",

    "&:hover": {
      borderColor: "var(--color-primary)",
    },
  }),

  singleValue: (base) => ({
    ...base,
    color: "var(--color-ink)",
  }),

  input: (base) => ({
    ...base,
    color: "var(--color-ink)",
  }),

  placeholder: (base) => ({
    ...base,
    color: "var(--color-muted)",
  }),

  menu: (base) => ({
    ...base,
    backgroundColor: "var(--color-card)",
    border: "1px solid var(--color-line)",
    borderRadius: 12,
    overflow: "hidden",
    zIndex: 9999,
  }),

  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "var(--color-primary)"
      : state.isFocused
      ? "var(--color-primary-light)"
      : "transparent",

    color: state.isSelected
      ? "#fff"
      : "var(--color-ink)",

    cursor: "pointer",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--color-muted)",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
  }),
};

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
  error={errors.username}
  onChange={(e) => {
    setForm((prev) => ({
      ...prev,
      username: e.target.value,
    }));

    if (errors.username) {
      setErrors((prev) => ({
        ...prev,
        username: "",
      }));
    }
  }}
/>

<SettingInput
  label="Display name"
  value={form.displayName}
  error={errors.displayName}
  onChange={(e) => {
    setForm((prev) => ({
      ...prev,
      displayName: e.target.value,
    }));

    if (errors.displayName) {
      setErrors((prev) => ({
        ...prev,
        displayName: "",
      }));
    }
  }}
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

  {/* Country */}

  <div className="space-y-2">

    <label className="text-sm font-medium text-ink">
      Country
    </label>

    <div className="relative">

      <Globe
        className="
          absolute
          left-3.5
          top-1/2
          -translate-y-1/2
          h-4
          w-4
          text-muted
          z-10
          pointer-events-none
        "
      />

      <Select
        options={countries}
        value={
          countries.find(
            (c) => c.label === form.country
          ) || null
        }
        onChange={(selected) =>
          setForm((prev) => ({
            ...prev,
            country: selected.label,
            city: "",
          }))
        }
        placeholder="Select country..."
        isSearchable
        styles={selectStyles}
        menuPortalTarget={document.body}
        menuPosition="fixed"
      />

    </div>

  </div>

  {/* City */}

  <div className="space-y-2">

    <label className="text-sm font-medium text-ink">
      City
    </label>

    <div className="relative">

      <MapPin
        className="
          absolute
          left-3.5
          top-1/2
          -translate-y-1/2
          h-4
          w-4
          text-muted
          z-10
          pointer-events-none
        "
      />

      <Select
        options={cities}
        value={
          cities.find(
            (c) => c.value === form.city
          ) || null
        }
        onChange={(selected) =>
          setForm((prev) => ({
            ...prev,
            city: selected.value,
          }))
        }
        placeholder="Select city..."
        isSearchable
        isDisabled={!form.country}
        styles={selectStyles}
        menuPortalTarget={document.body}
        menuPosition="fixed"
      />

    </div>

  </div>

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