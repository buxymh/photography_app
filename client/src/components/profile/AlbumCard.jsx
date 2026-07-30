import { motion } from "framer-motion";
import { Images } from "lucide-react";

function AlbumCard({ album, onClick }) {
  const usernames =
    album.users?.map((user) => `@${user.username}`).join(" • ") ||
    "@unknown";

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(album.id)}
      className="
        cursor-pointer
        overflow-hidden
        rounded-xl
        border
        border-line
        bg-card
        hover:border-primary/30
        hover:shadow-xl
        transition-all
        duration-300
      "
    >
      {/* Cover */}

      <div className="relative h-48 overflow-hidden">

        <img
          src={
            album.cover_url ||
            "https://placehold.co/800x500?text=Album"
          }
          alt={album.title}
          className="
            w-full
            h-full
            object-cover
          "
        />

        {/* Gradient */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/75
            via-black/20
            to-transparent
          "
        />

        {/* Photo count */}

        <div
          className="
            absolute
            bottom-4
            right-4
            flex
            items-center
            gap-2
            rounded-full
            bg-white/15
            backdrop-blur-md
            px-3
            py-1.5
            text-white
            text-sm
            font-medium
          "
        >
          <Images size={15} />

          {album.photosCount ?? 0} photos
        </div>

      </div>

      {/* Bottom */}

      <div className="p-5">

        <h3
          className="
            text-base
            font-semibold
            text-ink
            truncate
            font-display
          "
        >
          {album.title}
        </h3>

        <p
          className="
            mt-2
            text-sm
            text-muted
            line-clamp-2
          "
        >
          {usernames}
        </p>

      </div>
    </motion.div>
  );
}

export default AlbumCard;