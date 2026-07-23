/*
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useMemo, useState } from "react";

import Avatar from "../common/Avatar";
import { createAlbum } from "../../api/albums.api";

const TEMP_USER_ID =
  "8d28ecd1-f140-4212-b79f-5161c1937bff";

export default function CreateAlbumModal({
  open,
  onClose,
  users,
  ownerId,
  onCreated,
}) {
  // ---------------- State ---------------- 

  const [title, setTitle] = useState("");

  const [visibility, setVisibility] =
    useState("public");

  const [memberInput, setMemberInput] =
    useState("");

  const [members, setMembers] = useState([]);

  // ---------------- Load users ---------------- 

  // ---------------- Suggestions ---------------- 
console.log("STATE:", users);
const suggestions = useMemo(() => {
  const value = memberInput
    .replace(/^@/, "")
    .trim()
    .toLowerCase();

  if (!value) return [];

  return users.filter(
    (user) =>
      user.username.toLowerCase().includes(value) &&
      !members.some(
        (member) => member.id === user.id
      )
  );
}, [memberInput, users, members]);
  
    // ---------------- Member helpers ---------------- 

  function addMember(user) {
    setMembers((prev) => [...prev, user]);
    setMemberInput("");
  }

  function removeMember(id) {
    setMembers((prev) =>
      prev.filter((member) => member.id !== id)
    );
  }

  // ---------------- Create album ---------------- 

  async function handleCreateAlbum() {
    if (!title.trim()) {
      alert("Album title is required.");
      return;
    }

    try {
      await createAlbum({
        owner_id: ownerId,
        title,
        cover_url: null,
        visibility,
        members: members.map(
          (member) => member.id
        ),
      });

      onCreated?.();

      setTitle("");
      setVisibility("public");
      setMembers([]);
      setMemberInput("");

      onClose();
    } catch (error) {
      console.error(error);

      alert("Couldn't create album.");
    }
  }

  // ---------------- UI ---------------- 

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="
            fixed
            inset-0
            z-[100]
            bg-black/50
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-6
          "
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{ duration: 0.22 }}
            className="
              w-full
              max-w-xl
              rounded-3xl
              bg-card
              border
              border-line
              shadow-2xl
              overflow-hidden
            "
          >
                       // { Header }

            <div
              className="
                flex
                items-center
                justify-between
                px-7
                py-5
                border-b
                border-line
              "
            >
              <h2 className="text-xl font-semibold text-ink">
                Create Album
              </h2>

              <button
                onClick={onClose}
                className="
                  w-10
                  h-10
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  text-muted
                  hover:bg-background
                  hover:text-ink
                  transition-all
                "
              >
                <X size={20} />
              </button>
            </div>

           // { Body }

            <div className="px-7 py-7 space-y-7">

             // { Album title }

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Album Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="My Awesome Album"
                  className="
                    w-full
                    rounded-xl
                    px-4
                    py-3
                  "
                />

              </div>

             // { Invite members }

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Invite Members
                </label>

                <div className="relative">

                  <input
                    type="text"
                    value={memberInput}
                    onChange={(e) =>
                      setMemberInput(e.target.value)
                    }
                    placeholder="@username"
                    className="
                      w-full
                      rounded-xl
                      px-4
                      py-3
                    "
                  />

                  {suggestions.length > 0 && (

                    <div
                      className="
                        absolute
                        left-0
                        right-0
                        top-full
                        mt-2
                        bg-card
                        border
                        border-line
                        rounded-2xl
                        shadow-xl
                        overflow-hidden
                        max-h-60
                        overflow-y-auto
                        z-50
                      "
                    >

                      {suggestions.map((user) => (

                        <button
                          key={user.id}
                          type="button"
                          onClick={() =>
                            addMember(user)
                          }
                          className="
                            w-full
                            px-4
                            py-3
                            flex
                            items-center
                            gap-3
                            hover:bg-background
                            transition-colors
                          "
                        >

                          <Avatar
                            url={user.avatar_url}
                            username={user.username}
                            size="w-10 h-10"
                          />

                          <div className="text-left">

                            <p className="font-medium text-ink">
                              @{user.username}
                            </p>

                            <p className="text-xs text-muted">
                              {user.display_name}
                            </p>

                          </div>

                        </button>

                      ))}

                    </div>

                  )}

                </div>
                                {members.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {members.map((member) => (
                      <div
                        key={member.id}
                        className="
                          flex
                          items-center
                          gap-2
                          rounded-full
                          bg-primary/10
                          text-primary
                          px-3
                          py-1.5
                        "
                      >
                        <Avatar
                          url={member.avatar_url}
                          username={member.username}
                          size="w-6 h-6"
                        />

                        <span className="text-sm">
                          @{member.username}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeMember(member.id)}
                          className="hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

              </div>

             // { Visibility }

              <div>
                <label className="block text-sm font-medium text-ink mb-3">
                  Visibility
                </label>

                <div className="space-y-3">

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === "public"}
                      onChange={() => setVisibility("public")}
                    />

                    <div>
                      <p className="font-medium text-ink">
                        Public
                      </p>

                      <p className="text-sm text-muted">
                        Anyone can view this album.
                      </p>
                    </div>

                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === "private"}
                      onChange={() => setVisibility("private")}
                    />

                    <div>
                      <p className="font-medium text-ink">
                        Private
                      </p>

                      <p className="text-sm text-muted">
                        Only invited members can access it.
                      </p>
                    </div>

                  </label>

                </div>
              </div>

            </div>

           // { Footer }

            <div
              className="
                border-t
                border-line
                px-7
                py-5
                flex
                justify-end
                gap-3
              "
            >

              <button
                type="button"
                onClick={onClose}
                className="
                  px-5
                  py-2.5
                  rounded-xl
                  border
                  border-line
                  hover:bg-background
                  transition
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCreateAlbum}
                className="
                  px-5
                  py-2.5
                  rounded-xl
                  bg-primary
                  text-white
                  hover:opacity-90
                  transition
                "
              >
                Create Album
              </button>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
*/



import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useMemo, useState } from "react";

import Avatar from "../common/Avatar";
import { createAlbum } from "../../api/albums.api";
import toast from "react-hot-toast";
import EmptyState from "../layout/EmptyState";

export default function CreateAlbumModal({
  open,
  onClose,
  users,
  ownerId,
  onCreated,
}) {

  console.log("PROP USERS");
console.log(users);
  // State

  const [title, setTitle] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [memberInput, setMemberInput] = useState("");
  const [members, setMembers] = useState([]);
  const [creating, setCreating] = useState(false);
  // Suggestions

  const suggestions = useMemo(() => {
    const value = memberInput
      .replace(/^@/, "")
      .trim()
      .toLowerCase();

    if (!value) return [];

    return users.filter(
      (user) =>
        !members.some((m) => m.id === user.id) &&
        user.username.toLowerCase().includes(value)
    );
  }, [memberInput, members, users]);

  // Helpers

  function addMember(user) {
    setMembers((prev) => [...prev, user]);
    setMemberInput("");
  }

  function removeMember(id) {
    setMembers((prev) =>
      prev.filter((member) => member.id !== id)
    );
  }

async function handleCreateAlbum() {
  if (!title.trim()) {
    toast.error("Album title is required.");
    return;
  }

  const toastId = toast.loading("Creating album...");
  setCreating(true);

  try {
    await createAlbum({
      owner_id: ownerId,
      title,
      cover_url: null,
      visibility,
      members: members.map((member) => member.id),
    });

    setTitle("");
    setVisibility("public");
    setMemberInput("");
    setMembers([]);

    toast.success("Album created successfully.", {
      id: toastId,
    });

    onCreated?.();
    onClose();
  } catch (error) {
    console.error(error);

    toast.error("Couldn't create album.", {
      id: toastId,
    });
  } finally {
    setCreating(false);
  }
}

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          transition={{ duration: 0.2 }}
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/50
            backdrop-blur-sm
            p-6
          "
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{ duration: 0.2 }}
            className="
              w-full
              max-w-xl
              rounded-3xl
              bg-card
              border
              border-line
              shadow-2xl
              overflow-hidden
            "
          >
            {/* Header */}

            <div
              className="
                flex
                items-center
                justify-between
                px-7
                py-5
                border-b
                border-line
              "
            >
              <h2 className="text-xl font-semibold text-ink">
                Create Album
              </h2>


<button
  type="button"
  onClick={onClose}
  disabled={creating}
                className="
                  w-10
                  h-10
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  text-muted
                  hover:bg-background
                  transition
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}

            <div className="px-7 py-7 space-y-7">

              {/* Album title */}

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Album Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="My Awesome Album"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-line
                    bg-background
                    px-4
                    py-3
                    outline-none
                    focus:border-primary
                  "
                />

              </div>

              {/* Invite members */}

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Invite Members
                </label>

                <div className="relative">

                  <input
                    type="text"
                    value={memberInput}
                    onChange={(e) =>
                      setMemberInput(e.target.value)
                    }
                    placeholder="@username"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-line
                      bg-background
                      px-4
                      py-3
                      outline-none
                      focus:border-primary
                    "
                  />
                  {memberInput.trim() && (
  <div
    className="
      absolute
      left-0
      right-0
      top-full
      mt-2
      max-h-60
      overflow-y-auto
      rounded-2xl
      border
      border-line
      bg-card
      shadow-xl
      z-50
    "
  >
    {suggestions.length > 0 ? (
      suggestions.map((user) => (
        <button
          key={user.id}
          type="button"
          onClick={() => addMember(user)}
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            hover:bg-background
            transition-colors
          "
        >
          <Avatar
            url={user.avatar_url}
            username={user.username}
            size="w-10 h-10"
          />

          <div className="text-left">
            <p className="font-medium text-ink">
              @{user.username}
            </p>

            {user.display_name && (
              <p className="text-xs text-muted">
                {user.display_name}
              </p>
            )}
          </div>
        </button>
      ))
    ) : (
      <div className="p-6">
        <EmptyState
          title="No users found"
          description="Try another username."
        />
      </div>
    )}
  </div>
)}

                </div>

                {members.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {members.map((member) => (
                      <div
                        key={member.id}
                        className="
                          flex
                          items-center
                          gap-2
                          rounded-full
                          bg-primary/10
                          text-primary
                          px-3
                          py-1.5
                        "
                      >
                        <Avatar
                          url={member.avatar_url}
                          username={member.username}
                          size="w-6 h-6"
                        />

                        <span className="text-sm">
                          @{member.username}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            removeMember(member.id)
                          }
                          className="
                            hover:text-red-500
                            transition-colors
                          "
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Visibility */}

              <div>

                <label className="block text-sm font-medium text-ink mb-3">
                  Visibility
                </label>

                <div className="space-y-3">

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === "public"}
                      onChange={() =>
                        setVisibility("public")
                      }
                    />

                    <div>
                      <p className="font-medium text-ink">
                        Public
                      </p>

                      <p className="text-sm text-muted">
                        Anyone can view this album.
                      </p>
                    </div>

                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === "private"}
                      onChange={() =>
                        setVisibility("private")
                      }
                    />

                    <div>
                      <p className="font-medium text-ink">
                        Private
                      </p>

                      <p className="text-sm text-muted">
                        Only invited members can access it.
                      </p>
                    </div>

                  </label>

                </div>

              </div>

            </div>
                        {/* Footer */}

            <div
              className="
                border-t
                border-line
                px-7
                py-5
                flex
                justify-end
                gap-3
              "
            >
<button
  type="button"
  onClick={onClose}
  disabled={creating}
                className="
                  px-5
                  py-2.5
                  rounded-xl
                  border
                  border-line
                  hover:bg-background
                  transition
                "
              >
                Cancel
              </button>

<button
  type="button"
  onClick={handleCreateAlbum}
  disabled={creating}
  className="
    px-5
    py-2.5
    rounded-xl
    bg-primary
    text-white
    hover:opacity-90
    transition
    disabled:opacity-60
    disabled:cursor-not-allowed
  "
>
  {creating ? "Creating..." : "Create Album"}
</button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}