import { useState } from "react";

import { updateUser } from "../../../api/users.api";

import SettingSection from "../SettingSection";
import SettingButton from "../../common/SettingButton";
import ToggleSwitch from "../../common/ToggleSwitch";
import SelectionChips from "../../common/SelectionChips";
import toast from "react-hot-toast";

export default function PhotographySection({
  user,
  setUser,
  categories,
}) {
  const [defaultCategoryId, setDefaultCategoryId] = useState(
    user.default_category_id
  );

  const [visibility, setVisibility] = useState(
    user.default_visibility
  );

  const [autoExtractExif, setAutoExtractExif] = useState(
    user.auto_extract_exif
  );

  const [saving, setSaving] = useState(false);

async function handleSave() {
  const loadingToast = toast.loading(
    "Updating photography preferences..."
  );

  setSaving(true);

  try {
    const response = await updateUser(user.id, {
      default_category_id: defaultCategoryId,
      default_visibility: visibility,
      auto_extract_exif: autoExtractExif,
    });

    setUser(response.data);

    toast.success("Photography preferences updated.", {
      id: loadingToast,
    });
  } catch (error) {
    console.error(error);

    toast.error(
      "Failed to update photography preferences.",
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
      id="photography"
      title="Photography Preferences"
      description="Choose your default upload preferences."
    >
      <div className="space-y-8">

        {/* Visibility */}

<div>
  <h3 className="font-medium text-ink mb-3">
    Default Visibility
  </h3>

  <SelectionChips
    rounded="xl"
    value={visibility}
    onChange={setVisibility}
    options={[
      {
        label: "Public",
        value: "public",
      },
      {
        label: "Private",
        value: "private",
      },
    ]}
  />
</div>

        {/* Categories */}

        <div>
  <h3 className="font-medium text-ink mb-3">
    Default Category
  </h3>

  <SelectionChips
    value={defaultCategoryId}
    onChange={setDefaultCategoryId}
    options={[
      {
        label: "None",
        value: null,
      },
      ...categories.map((category) => ({
        label: category.name,
        value: category.id,
      })),
    ]}
  />
</div>

        {/* EXIF */}

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-medium text-ink">
              Automatically extract EXIF
            </h3>

            <p className="text-sm text-muted mt-1">
              Read camera information automatically when uploading photos.
            </p>

          </div>

          <ToggleSwitch
            checked={autoExtractExif}
            onChange={setAutoExtractExif}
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