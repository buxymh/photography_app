import { useEffect, useState } from 'react';
import { likePhoto, unlikePhoto, checkUserLiked } from '../../api/likes.api';
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

//const TEMP_USER_ID = 'housses_id';
function LikeButton({ photoId, initialLikeCount }) {
  const { user } = useAuth();
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(initialLikeCount);

useEffect(() => {
    if (!user) return;

    checkUserLiked(user.id, photoId)
        .then((response) => setLiked(response.data.liked))
        .catch(console.error);
}, [photoId, user]);

    const handleToggleLike = (e) => {
      if (!user) {
  alert("Please login to like photos.");
  return;
}
        e.stopPropagation();
        if(liked) {
          unlikePhoto({
    user_id: user.id,
    photo_id: photoId,
})
               .then(() => {
                   setLiked(false);
                   setLikeCount((count) => count - 1);
               })
               .catch((error) => console.log(error));
        } else {
          likePhoto({
    user_id: user.id,
    photo_id: photoId,
})
               .then(() => {
                  setLiked(true);
                  setLikeCount((count) => count + 1);
               })
               .catch((error) => console.log(error));
        }
    };

  return (
    <motion.button
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.85 }}
  onClick={handleToggleLike}
  className="flex items-center gap-1.5"
>
  <motion.div
    animate={
      liked
        ? { scale: [1, 1.35, 1] }
        : { scale: 1 }
    }
    transition={{ duration: 0.25 }}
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

  <span className="text-sm text-ink">
    {likeCount}
  </span>
</motion.button>
  );
}

export default LikeButton;