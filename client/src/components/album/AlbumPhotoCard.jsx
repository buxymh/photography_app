import { X } from "lucide-react";

function AlbumPhotoCard({
  photo,
  isOwner,
  onOpen,
  onRemove,
}) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-line
        bg-card
        cursor-pointer
      "
    >
      <img
        src={photo.img_url}
        alt={photo.description || "photo"}
        onClick={() => onOpen(photo.id)}
        className="
          w-full
          h-56
          object-cover
          transition-transform
          duration-300
          group-hover:scale-105
        "
      />

      {isOwner && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(photo.id);
          }}
          className="
            absolute
            top-3
            right-3
            w-8
            h-8
            rounded-full
            bg-white/90
            flex
            items-center
            justify-center
            text-red-500
            opacity-0
            group-hover:opacity-100
            transition
          "
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export default AlbumPhotoCard;