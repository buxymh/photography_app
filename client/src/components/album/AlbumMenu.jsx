import {
  ImagePlus,
  Pencil,
  UserPlus,
  UserMinus,
  Lock,
  Trash2,
} from "lucide-react";

function AlbumMenu({
  open,
  menuRef,
  isOwner,
  visibility,
  onAddPhotos,
  onRename,
  onInviteMembers,
  onRemoveMembers,
  onMakePrivate,
  onDeleteAlbum,
})

{

if (!open) return null;

  return (
    <div
      ref={menuRef}
      className="
        absolute
        top-14
        right-0
        w-60
        rounded-2xl
        border
        border-line
        bg-card
        shadow-xl
        overflow-hidden
        z-50
      "
    >
      <button
        onClick={onAddPhotos}
        className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-3
          text-left
          hover:bg-primary-light
          transition
        "
      >
        <ImagePlus size={18} />
        Add Photos
      </button>

      <button
        onClick={onRename}
        className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-3
          text-left
          hover:bg-primary-light
          transition
        "
      >
        <Pencil size={18} />
        Rename Album
      </button>

      {isOwner && (
        <>
          <button
            onClick={onInviteMembers}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              text-left
              hover:bg-primary-light
              transition
            "
          >
            <UserPlus size={18} />
            Invite Members
          </button>

          <button
            onClick={onRemoveMembers}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              text-left
              hover:bg-primary-light
              transition
            "
          >
            <UserMinus size={18} />
            Remove Members
          </button>
        </>
      )}

      <button
        onClick={onMakePrivate}
        className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-3
          text-left
          hover:bg-primary-light
          transition
        "
      >
        <Lock size={18} />

{visibility === "private"
  ? "Make Public"
  : "Make Private"}
  
      </button>

      {isOwner && (
        <button
          onClick={onDeleteAlbum}
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-left
            text-red-500
            hover:bg-red-50
            transition
          "
        >
          <Trash2 size={18} />
          Delete Album
        </button>
      )}
    </div>
  );
}

export default AlbumMenu;