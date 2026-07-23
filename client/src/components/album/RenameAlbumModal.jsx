import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function RenameAlbumModal({
  open,
  title,
  onClose,
  onSave,
}) {
  const [value, setValue] = useState("");
  const [saving, setSaving] = useState(false);

  //error bsh app raha tkhdm normal, karita w sy
  useEffect(() => {
    if (open) {
      setValue(title);
    }
  }, [open, title]);

async function handleSave() {
  if (!value.trim()) {
    toast.error("Album title cannot be empty.");
    return;
  }

  setSaving(true);

  try {
    await onSave(value.trim());
  } finally {
    setSaving(false);
  }
}

  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        flex
        items-center
        justify-center
        z-[70]
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-3xl
          bg-card
          border
          border-line
          overflow-hidden
        "
      >
        <div className="p-6 border-b border-line">
          <h2 className="text-xl font-bold">
            Rename Album
          </h2>
        </div>

        <div className="p-6">
          <input
            type="text"
            value={value}
            onChange={(e) =>
              setValue(e.target.value)
            }
            placeholder="Album title"
            className="
              w-full
              rounded-xl
              border
              border-line
              px-4
              py-3
              outline-none
            "
          />
        </div>

        <div
          className="
            p-6
            border-t
            border-line
            flex
            justify-end
            gap-3
          "
        >
<button
  onClick={onClose}
  disabled={saving}
            className="
              px-5
              py-2
              rounded-xl
              border
              border-line
            "
          >
            Cancel
          </button>

<button
  onClick={handleSave}
  disabled={saving}
  className="
    px-5
    py-2
    rounded-xl
    bg-primary
    text-white
    disabled:opacity-60
    disabled:cursor-not-allowed
  "
>
  {saving ? "Saving..." : "Save"}
</button>
        </div>
      </div>
    </div>
  );
}

export default RenameAlbumModal;