import { useEffect, useMemo, useState } from "react";
import { X, Search } from "lucide-react";

import { getAllUsers } from "../../api/users.api";
import { sendInvitations } from "../../api/albums.api";
import toast from "react-hot-toast";
import EmptyState from "../layout/EmptyState";
//import { useAuth } from "../../context/AuthContext";

//const TEMP_USER_ID = "housses_id";

function InviteMembersModal({
  open,
  album,
  onClose,
  onInvited,
}) {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [inviting, setInviting] = useState(false);
  //const { user: currentUser } = useAuth();

  useEffect(() => {
    if (!open) return;

    getAllUsers()
      .then((response) => {
        setUsers(response.data);
      })
      .catch(console.error);
  }, [open]);

const handleClose = () => {
  setSelectedUsers([]);
  setSearch("");
  onClose();
};

  const availableUsers = useMemo(() => {
    if (!album) return [];

    const memberIds = album.album_members.map(
      (member) => member.user_id
    );

    return users.filter((user) => {
      const matchesSearch =
        user.username
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (user.display_name || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        !memberIds.includes(user.id) &&
        !user.deleted_at &&
        matchesSearch
      );
    });
  }, [users, album, search]);

  const toggleUser = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(
        selectedUsers.filter((id) => id !== userId)
      );
    } else {
      setSelectedUsers([
        ...selectedUsers,
        userId,
      ]);
    }
  };

async function handleInvite() {
  if (selectedUsers.length === 0) {
    toast.error("Please select at least one user.");
    return;
  }

  const toastId = toast.loading("Sending invitations...");
  setInviting(true);

  try {
    await sendInvitations(
      album.id,
      //currentUser.id,
      selectedUsers
    );

    toast.success("Invitations sent.", {
      id: toastId,
    });

    setSelectedUsers([]);
    setSearch("");

    onInvited?.();
    onClose();
  } catch (error) {
    console.error(error);

    toast.error("Failed to send invitations.", {
      id: toastId,
    });
  } finally {
    setInviting(false);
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
        z-[80]
      "
    >
      <div
        className="
          w-full
          max-w-xl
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
            Invite Members
          </h2>

          <button
          onClick={handleClose}
disabled={inviting}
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

        <div className="p-6">

          <div className="relative mb-5">
            <Search
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-muted
              "
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search users..."
              className="
                w-full
                rounded-xl
                border
                border-line
                pl-11
                pr-4
                py-3
                outline-none
              "
            />
          </div>

          <div
            className="
              max-h-80
              overflow-y-auto
              space-y-2
            "
          >
{availableUsers.length === 0 ? (
  <EmptyState
    title="No users found"
    description={
      search.trim()
        ? "Try searching for another username."
        : "There are no users available to invite."
    }
  />
) : (
              availableUsers.map((user) => (
                <label
                  key={user.id}
                  className="
                    flex
                    items-center
                    justify-between
                    border
                    border-line
                    rounded-2xl
                    px-4
                    py-3
                    cursor-pointer
                    hover:border-primary
                    transition-all
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <img
                      src={user.avatar_url}
                      alt={user.username}
                      className="
                        w-11
                        h-11
                        rounded-full
                        object-cover
                      "
                    />

                    <div>
                      <p
                        className="
                          font-semibold
                          text-ink
                        "
                      >
                        {user.username}
                      </p>

                      {user.display_name && (
                        <p
                          className="
                            text-sm
                            text-muted
                          "
                        >
                          {user.display_name}
                        </p>
                      )}
                    </div>
                  </div>

                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(
                      user.id
                    )}
                    onChange={() =>
                      toggleUser(user.id)
                    }
                    className="
                      w-5
                      h-5
                    "
                  />
                </label>
              ))
            )}
          </div>

        </div>

        <div
          className="
            px-6
            py-5
            border-t
            border-line
            flex
            justify-end
            gap-3
          "
        >
<button
  onClick={handleClose}
  disabled={inviting}
            className="
              px-5
              py-2.5
              rounded-xl
              border
              border-line
            "
          >
            Cancel
          </button>

<button
  onClick={handleInvite}
  disabled={
    selectedUsers.length === 0 || inviting
  }
  className="
    px-5
    py-2.5
    rounded-xl
    bg-primary
    text-white
    disabled:opacity-50
    disabled:cursor-not-allowed
  "
>
  {inviting ? "Sending..." : "Invite Selected"}
</button>
        </div>
      </div>
    </div>
  );
}

export default InviteMembersModal;