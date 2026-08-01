import { useEffect, useState } from "react";
import { Heart, MessageCircle, Leaf, Calendar } from "lucide-react";
import { motion } from "framer-motion";

import Avatar from "../common/Avatar";
import { useAuth } from "../../context/AuthContext";
import {
  likePhoto,
  unlikePhoto,
  checkUserLiked,
} from "../../api/likes.api";

function PhotoCard({ photo, onClick }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(photo._count.likes);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) return;

    checkUserLiked(photo.id)
      .then((response) => setLiked(response.data.liked))
      .catch(console.log);
  }, [photo.id, currentUser]);

  const handleToggleLike = (e) => {
    e.stopPropagation();

    if (liked) {
      unlikePhoto({
        user_id: currentUser.id,
        photo_id: photo.id,
      })
        .then(() => {
          setLiked(false);
          setLikeCount((count) => count - 1);
        })
        .catch(console.log);
    } else {
      likePhoto({
        user_id: currentUser.id,
        photo_id: photo.id,
      })
        .then(() => {
          setLiked(true);
          setLikeCount((count) => count + 1);
        })
        .catch(console.log);
    }
  };

  const handleCommentClick = (e) => {
    e.stopPropagation();
    onClick(photo.id);
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(photo.id)}
      className="
        cursor-pointer
        bg-card
        rounded-2xl
        border
        border-line
        p-3
        hover:border-primary/30
        hover:shadow-xl
        transition-all
        duration-300
        flex
        flex-col
        h-full
      "
    >
      {/* Photo */}

      <div className="overflow-hidden rounded-2xl">
        <motion.img
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.35 }}
          src={photo.img_url}
          alt={photo.description || "photo"}
          loading="lazy"
          className="
            w-full
            aspect-square
            object-cover
            rounded-2xl
          "
        />
      </div>

      {/* Content */}

      <div className="flex flex-col flex-1">

        {/* Header */}

        <div className="flex items-center justify-between mt-4">

          <div className="flex items-center gap-3 min-w-0">

            <Avatar
              url={photo.users.avatar_url}
              username={photo.users.username}
              size="w-9 h-9"
            />

            <p className="font-semibold text-ink truncate">
              {photo.users.username}
            </p>

          </div>

          <div className="flex items-center gap-4 shrink-0">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.85 }}
              onClick={handleToggleLike}
              className="flex items-center gap-1.5 text-ink"
            >
              <motion.div
                animate={
                  liked
                    ? {
                        scale: [1, 1.18, 1],
                        rotate: [0, -8, 8, 0],
                      }
                    : {
                        scale: 1,
                        rotate: 0,
                      }
                }
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
              >
                <Heart
                  size={18}
                  className={
                    liked
                      ? "fill-primary-hover text-primary-hover"
                      : "text-primary"
                  }
                />
              </motion.div>

              <span
                className={`text-sm font-medium ${
                  liked ? "text-primary" : "text-ink"
                }`}
              >
                {likeCount}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCommentClick}
              className="flex items-center gap-1.5 text-ink"
            >
              <MessageCircle
                size={18}
                className="text-primary"
              />

              <span className="text-sm font-medium">
                {photo._count.comments}
              </span>
            </motion.button>

          </div>

        </div>

        {/* Description */}

        <div className="flex-1">

          {photo.description && (
            <p
              className="
                mt-3
                text-sm
                text-muted
                leading-6
                line-clamp-3
                italic
              "
            >
              {photo.description}
            </p>
          )}

        </div>

        {/* Bottom */}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">

          <span
            className="
              flex
              items-center
              gap-2
              bg-primary-light
              text-primary
              px-3
              py-1.5
              rounded-full
              text-xs
              font-medium
              truncate
            "
          >
            <Leaf size={13} />

            {photo.categories?.name || "Uncategorized"}
          </span>

          <span
            className="
              flex
              items-center
              gap-1.5
              text-xs
              text-muted
              shrink-0
            "
          >
            <Calendar size={13} />

            {new Date(photo.created_at).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
                year: "numeric",
              }
            )}
          </span>

        </div>

      </div>
    </motion.div>
  );
}

export default PhotoCard;