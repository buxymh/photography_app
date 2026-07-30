/*
import { useEffect, useState } from 'react';
import { Heart, MessageCircle, Leaf, Calendar } from 'lucide-react';
import Avatar from '../common/Avatar';
import { likePhoto, unlikePhoto, checkUserLiked } from '../../api/likes.api';
import { motion } from "framer-motion";

const currentUser.id = 'housses_id';

function PhotoCard({ photo, onClick }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(photo._count.likes);

  useEffect(() => {
    checkUserLiked(currentUser.id, photo.id)
      .then((response) => setLiked(response.data.liked))
      .catch((error) => console.log(error));
  }, [photo.id]);

  const handleToggleLike = (e) => {
    e.stopPropagation();

    if (liked) {
      unlikePhoto({ user_id: currentUser.id, photo_id: photo.id })
        .then(() => {
          setLiked(false);
          setLikeCount((count) => count - 1);
        })
        .catch((error) => console.log(error));
    } else {
      likePhoto({ user_id: currentUser.id, photo_id: photo.id })
        .then(() => {
          setLiked(true);
          setLikeCount((count) => count + 1);
        })
        .catch((error) => console.log(error));
    }
  };

  const handleCommentClick = (e) => {
    e.stopPropagation();
    onClick(photo.id);
  };

  return (
    <div className="
bg-white
rounded-2xl
overflow-hidden
shadow-sm
border border-line
flex flex-col
h-full
"
      onClick={() => onClick(photo.id)}
      className="cursor-pointer rounded-2xl bg-white p-3 hover:shadow-lg transition-shadow"
    >
      <img
        src={photo.img_url}
        alt={photo.description || 'photo'}
        className="w-full h-72 object-cover rounded-2xl"
      />

      <div className="flex items-center justify-between mt-3 px-1">
        <div className="flex items-center gap-2">
          <Avatar url={photo.users.avatar_url} username={photo.users.username} size="w-9 h-9" />
          <p className="font-semibold text-ink">{photo.users.username}</p>
        </div>

        <div className="flex items-center gap-4">
          <motion.button
    whileTap={{ scale: 0.85 }}
    whileHover={{ scale: 1.08 }}
    onClick={handleToggleLike}
    className="flex items-center gap-1"
>
            <motion.div
    animate={
        liked
            ? {
                  scale: [1, 1.35, 1],
              }
            : {
                  scale: 1,
              }
    }
    transition={{
        duration: 0.25,
    }}
>
    <Heart
        size={18}
        className={
            liked
                ? "fill-red-500 text-red-500"
                : "text-primary"
        }
    />
</motion.div>
            <span className="text-sm text-ink">{likeCount}</span>
          </motion.button>

          <button onClick={handleCommentClick} className="flex items-center gap-1">
            <MessageCircle size={18} className="text-primary" />
            <span className="text-sm text-ink">{photo._count.comments}</span>
          </button>
        </div>
      </div>

      {photo.description && (
        <p className="mt-2 text-muted text-sm line-clamp-4">{photo.description}</p>
      )}

      <div className="mt-auto flex items-center justify-between pt-4">
        <span className="flex items-center gap-1.5 bg-primary-light/60 backdrop-blur-sm text-primary-dark px-3 py-1 rounded-full text-xs font-medium">
          <Leaf size={14} />
          {photo.categories?.name || 'Uncategorized'}
        </span>

        <span className="flex items-center gap-1 text-muted/80 text-xs">
          <Calendar size={14} />
          {new Date(photo.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      </div>
    </div>
  );
}

export default PhotoCard;
*/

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

//const currentUser.id = "housses_id";

function PhotoCard({ photo, onClick }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(photo._count.likes);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) return;
    checkUserLiked(photo.id)
      .then((response) => setLiked(response.data.liked))
      .catch((error) => console.log(error));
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
        .catch((error) => console.log(error));
    } else {
      likePhoto({
        user_id: currentUser.id,
        photo_id: photo.id,
      })
        .then(() => {
          setLiked(true);
          setLikeCount((count) => count + 1);
        })
        .catch((error) => console.log(error));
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
          className="
            w-full
            h-72
            aspect-square
            rounded-2xl
            object-cover
          "
        />
      </div>

      {/* Content */}

      <div className="flex flex-col flex-1">

        {/* Header */}

        <div className="flex items-center justify-between mt-4 px-1">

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

          <div className="flex items-center gap-3">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.85 }}
              onClick={handleToggleLike}
              className="
                flex
                items-center
                gap-1.5
                text-ink
              "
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
  className={`text-sm font-medium transition-colors ${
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
              className="
                flex
                items-center
                gap-1.5
                text-ink
              "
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

        <div className="mt-auto flex items-center justify-between pt-5">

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