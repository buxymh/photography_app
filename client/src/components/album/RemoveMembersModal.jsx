import { X } from "lucide-react";
import Avatar from "../common/Avatar";
import { removeMember } from "../../api/albums.api";
import { useState } from "react";
import toast from "react-hot-toast";
import EmptyState from "../layout/EmptyState";

function RemoveMembersModal({
  open,
  album,
  onClose,
  onRemoved,
}) {

    const [removingUserId, setRemovingUserId] = useState(null);

  if (!open || !album) return null;

  const members = album.album_members.filter(
    (member) => member.role !== "admin"
  );

async function handleRemove(userId) {
  if (
    !window.confirm(
      "Remove this member from the album?"
    )
  ) {
    return;
  }

  const toastId = toast.loading("Removing member...");
  setRemovingUserId(userId);

  try {
    await removeMember(album.id, userId);

    toast.success("Member removed successfully.", {
      id: toastId,
    });

    onRemoved?.();
    onClose();
  } catch (error) {
    console.error(error);

    toast.error("Failed to remove member.", {
      id: toastId,
    });
  } finally {
    setRemovingUserId(null);
  }
}

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        flex
        items-center
        justify-center
        z-[80]
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-3xl
          bg-card
          border
          border-line
          overflow-hidden
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            px-6
            py-5
            border-b
            border-line
          "
        >
          <h2
            className="
              text-xl
              font-bold
              text-ink
            "
          >
            Remove Members
          </h2>

          <button
          onClick={onClose}
disabled={removingUserId !== null}
            className="
              w-9
              h-9
              rounded-xl
              border
              border-line
              flex
              items-center
              justify-center
              hover:bg-primary-light
              transition-all
            "
          >
            <X size={18} />
          </button>
        </div>

        <div
          className="
            p-6
            max-h-[420px]
            overflow-y-auto
            space-y-3
          "
        >
{members.length === 0 ? (
  <EmptyState
    title="No removable members"
    description="Only invited members can be removed from this album."
  />
) : (
            members.map((member) => (
              <div
                key={member.user_id}
                className="
                  flex
                  items-center
                  justify-between
                  border
                  border-line
                  rounded-2xl
                  px-4
                  py-3
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <Avatar
                    url={member.users.avatar_url}
                    username={member.users.username}
                    size="w-11 h-11"
                  />

                  <div>
                    <p
                      className="
                        font-semibold
                        text-ink
                      "
                    >
                      {member.users.username}
                    </p>

                    <p
                      className="
                        text-sm
                        text-muted
                      "
                    >
                      {member.users.display_name}
                    </p>
                  </div>
                </div>

<button
  onClick={() =>
    handleRemove(member.user_id)
  }
  disabled={removingUserId !== null}
  className="
    px-4
    py-2
    rounded-xl
    bg-red-500
    text-white
    hover:bg-red-600
    transition-all
    disabled:opacity-50
    disabled:cursor-not-allowed
  "
>
  {removingUserId === member.user_id
    ? "Removing..."
    : "Remove"}
</button>
              </div>
            ))
          )}
        </div>

        <div
          className="
            px-6
            py-5
            border-t
            border-line
            flex
            justify-end
          "
        >
<button
  onClick={onClose}
  disabled={removingUserId !== null}
            className="
              px-5
              py-2.5
              rounded-xl
              border
              border-line
            "
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default RemoveMembersModal;