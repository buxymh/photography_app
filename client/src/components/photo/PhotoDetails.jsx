import { useState, useEffect } from "react";
import {
  X,
  Pencil,
  Trash2,
  MessageCircle,
  Tag,
  Calendar,
} from "lucide-react";
import { lenis } from "../../lib/lenis";
import {
  getPhotoById,
  updatePhoto,
  deletePhoto,
} from "../../api/photos.api";

import {
  getCommentsByPhotoId,
  createComment,
} from "../../api/comments.api";
import ConfirmDialog from "../common/ConfirmDialog";
import { getAllCategories } from "../../api/categories.api";
import ImageWithFallback from "./ImageWithFallback";
import Avatar from "../common/Avatar";
import LikeButton from "./LikeButton";
import SelectionChips from '../common/SelectionChips';
import PhotoDetailsSkeleton from "./PhotoDeatailsSkeleton";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

//const currentUser.id = "housses_id";

export default function PhotoDetail({
  photoId,
  onClose,
  onUpdated,
  onDeleted,
}) {
  const [photo, setPhoto] = useState(null);

  const [comments, setComments] = useState([]);

  const [categories, setCategories] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [newComment, setNewComment] = useState("");
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const { user: currentUser } = useAuth();
  const [editDescription, setEditDescription] =
    useState("");

  const [editCategoryId, setEditCategoryId] =
    useState("");

  const [visibility, setVisibility] = useState("public");
  const [loading, setLoading] = useState(true);

function openProfile(userId) {
  onClose(); // closes the photo modal
  navigate(`/profile/${userId}`);
}

useEffect(() => {
  lenis.stop();

  return () => {
    lenis.start();
  };
}, []);

useEffect(() => {
  async function fetchData() {
    setLoading(true);

    try {
      const [
        photoResponse,
        commentsResponse,
        categoriesResponse,
      ] = await Promise.all([
        getPhotoById(photoId),
        getCommentsByPhotoId(photoId),
        getAllCategories(),
      ]);

      setPhoto(photoResponse.data);

      setVisibility(photoResponse.data.visibility);

      setEditDescription(
        photoResponse.data.description || ""
      );

      setEditCategoryId(
        photoResponse.data.category_id || ""
      );

      setComments(commentsResponse.data);

      setCategories(categoriesResponse.data);

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  fetchData();
}, [photoId]);

  async function handleAddComment() {
    if (!newComment.trim()) return;

    try {
      const response = await createComment({
        user_id: currentUser.id,
        photo_id: photoId,
        content: newComment,
      });

      setComments((previous) => [
        ...previous,
        response.data,
      ]);

      setNewComment("");
      toast.success("Comment posted.");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  }

async function handleSaveEdit() {
  try {
    const response = await updatePhoto(photoId, {
      description: editDescription,
      category_id: editCategoryId || null,
      visibility,
    });

    const selectedCategory = categories.find(
      (category) => category.id === editCategoryId
    );

    const updatedPhoto = {
      ...response.data,
      categories: selectedCategory || null,
    };

    setPhoto((previous) => ({
      ...previous,
      ...updatedPhoto,
    }));

    onUpdated?.(photoId, updatedPhoto);

    setIsEditing(false);
    toast.success("Photo updated.");
  } catch (error) {
    console.log(error);
    toast.error("Something went wrong.");
  }
}

  async function handleDelete() {

    try {
      await deletePhoto(photoId);
      toast.success("Photo deleted.");

      if (onDeleted) {
        onDeleted(photoId);
      }

      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  }

  if (loading) {
  return <PhotoDetailsSkeleton onClose={onClose} />;
}

  if (!photo) return null;

  const isOwner =
    photo.user_id === currentUser.id;

  return (
  <div
    className="
      fixed
      inset-0
      z-50
      bg-black/70
      backdrop-blur-sm
      flex
      items-center
      justify-center
      p-6
    "
  >
    <div
      className="
        w-[95vw]
        h-[95vh]
        bg-card
        rounded-xl
        overflow-hidden
        shadow-2xl
        border
        border-line
        flex
        flex-col
      "
    >

      {/* Header */}

      <div
        className="
          h-16
          border-b
          border-line
          flex
          items-center
          justify-between
          px-6
          shrink-0
        "
      >
        <button
          onClick={onClose}
          className="
            flex
            items-center
            gap-2
            text-muted
            hover:text-ink
          "
        >
          <X size={20} />

          <span>Close</span>
        </button>

        {isOwner && !isEditing && (
          <div className="flex gap-3">

            <button
              onClick={() => setIsEditing(true)}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                bg-primary-light
                text-primary
                hover:bg-primary
                hover:text-white
                transition-all
              "
            >
              <Pencil size={16} />

              Edit
            </button>

            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                bg-red-500
                text-white
                hover:bg-red-600
              "
            >
              <Trash2 size={16} />
              Delete
            </button>

          </div>
        )}

      </div>

      {/* Body */}

      <div className="flex flex-col md:flex-row flex-1 min-h-0 overflow-y-auto md:overflow-hidden">

        {/* Left */}

<div
  className="
    w-full
    md:w-[66%]
    h-[45vh]
    md:h-auto
    shrink-0
    bg-background
    flex
    items-center
    justify-center
    p-3
  "
>

<ImageWithFallback
  src={photo.img_url}
  alt={photo.description}
  className="max-w-full max-h-full object-contain rounded-xl select-none"
/>

        </div>

        {/* Right */}

<div
  data-lenis-prevent
  className="
    w-full
    md:w-[34%]
    border-t
    md:border-t-0
    md:border-l
    border-line
    overflow-y-auto
    overflow-x-hidden
    overscroll-contain
    bg-card
    px-2
  "
>
          <div className="max-w-md mx-auto px-2 py-5 space-y-7">
          {/* Author */}

<div
  className="flex items-center gap-3 mb-2 cursor-pointer"
  onClick={() => openProfile(photo.users.id)}
>

  <Avatar
    url={photo.users.avatar_url}
    username={photo.users.username}
    size="w-12 h-12"
  />

  <div>

    <h2 className="text-lg font-semibold text-ink">
      {photo.users.username}
    </h2>

    <p className="text-sm text-muted">
      @{photo.users.username}
    </p>

  </div>

</div>

{/* Category */}

<div>

  <p className="text-xs uppercase tracking-wider text-muted mt-3 mb-1">
    Category
  </p>

  {isEditing ? (

    <select
      value={editCategoryId}
      onChange={(e) =>
        setEditCategoryId(e.target.value)
      }
      className="w-full"
    >
      <option value="">No category</option>

      {categories.map((category) => (
        <option
          key={category.id}
          value={category.id}
        >
          {category.name}
        </option>
      ))}

    </select>

  ) : (

    <div
      className="
        inline-flex
        items-center
        gap-2
        px-3
        py-1.5
        rounded-full
        bg-primary-light
        text-primary
        text-sm
        font-medium
      "
    >
      <Tag size={15} />

      {photo.categories?.name || "Uncategorized"}



    </div>



  )}

  <div>
  <p className="text-xs uppercase tracking-wider text-muted mb-2 mt-4">
    Visibility
  </p>

  {isEditing ? (
    <SelectionChips
      rounded="xl"
      value={visibility}
      onChange={setVisibility}
      options={[
        { label: "Public", value: "public" },
        { label: "Private", value: "private" },
      ]}
    />
  ) : (
    <div
      className="
        inline-flex
        items-center
        px-2.5
        py-1
        rounded-xl
        bg-primary-light
        text-primary
        text-sm
        font-medium
      "
    >
      {photo.visibility === "public"
        ? "Public"
        : "Private"}
    </div>
  )}
</div>

</div>

{/* Description */}

<div>

  <p className="text-xs uppercase tracking-wider text-muted">
    Description
  </p>

  {isEditing ? (

    <textarea
      rows={5}
      value={editDescription}
      onChange={(e) =>
        setEditDescription(e.target.value)
      }
      className="
        w-full
        resize-none
      "
    />

  ) : (

    <p className="text-ink leading-8 text-[15px] italic break-words">
      {photo.description ||
        "No description provided."}
    </p>

  )}

</div>

{/* Actions */}

{isEditing && (

  <div className="flex gap-3">

    <button
      onClick={handleSaveEdit}
      className="
        btn-primary
        px-5
        py-2
        rounded-xl
      "
    >
      Save
    </button>

    <button
      onClick={() => setIsEditing(false)}
      className="
        btn-secondary
        px-5
        py-2
        rounded-xl
      "
    >
      Cancel
    </button>

  </div>

)}

{/* Date & Likes */}

<div
  className="
    flex
    items-center
    justify-between
    border-t
    border-line
    pt-2
    mb-2
  "
>

  <div
    className="
      flex
      items-center
      gap-2
      text-muted
      text-sm
    "
  >
    <Calendar size={16} />

    {new Date(photo.created_at).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    )}

  </div>

  <LikeButton
    photoId={photo.id}
    initialLikeCount={photo._count.likes}
  />

</div>

{/* EXIF */}

{photo.exif_data && (

  <div
    className="
      border-t
      border-line
      pt-5
    "
  >

    <h3 className="font-semibold text-ink mb-4">
      Camera Information
    </h3>

    <div className="space-y-2 text-sm">

      <p>
        <span className="font-medium">
          Camera:
        </span>{" "}
        {photo.exif_data.camera_make || photo.exif_data.camera_model
          ? `${photo.exif_data.camera_make || ""} ${photo.exif_data.camera_model || ""}`.trim()
          : "Unavailable"}
      </p>

      <p>
        <span className="font-medium">
          ISO:
        </span>{" "}
        {photo.exif_data.iso || "Unavailable"}
      </p>

      <p>
        <span className="font-medium">
          Aperture:
        </span>{" "}
        {photo.exif_data.aperture ? `f/${photo.exif_data.aperture}` : "Unavailable"}
      </p>

      <p>
        <span className="font-medium">
          Shutter:
        </span>{" "}
        {photo.exif_data.shutter_speed || "Unavailable"}
      </p>

    </div>

  </div>

)}

{/* Comments */}

<div
  className="
    border-t
    border-line
    pt-6
  "
>

  <h3
    className="
      flex
      items-center
      gap-2
      font-semibold
      text-ink
      mb-4
    "
  >
    <MessageCircle size={18} />

    Comments
  </h3>
  <div className="space-y-4">

  {comments.length === 0 ? (

    <p className="text-sm text-muted">
      No comments yet.
    </p>

  ) : (

    comments.map((comment) => (

      <div
        key={comment.id}
        className="flex gap-3"
      >
  <div
    className="flex gap-3 cursor-pointer"
    onClick={() => openProfile(comment.users.id)}
  >
        <Avatar
          url={comment.users.avatar_url}
          username={comment.users.username}
          size="w-9 h-9"
        />

        <div className="flex-1">

          <div className="flex items-center gap-2">

            <span className="font-medium text-ink">
              {comment.users.username}
            </span>

            <span className="text-xs text-muted">
              {new Date(
                comment.created_at
              ).toLocaleDateString()}
            </span>

          </div>

          <p className="text-sm text-ink mt-1 leading-6">
            {comment.content}
          </p>

        </div>
</div>
      </div>

    ))

  )}

</div>

{/* Add Comment */}

<div
  className="
    mt-4
    flex
    gap-3
  "
>

  <input
    type="text"
    value={newComment}
    onChange={(e) =>
      setNewComment(e.target.value)
    }
    placeholder="Write a comment..."
    className="flex-1"
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        handleAddComment();
      }
    }}
  />

  <button
    onClick={handleAddComment}
    className="
      btn-primary
      px-5
      rounded-xl
      shrink-0
    "
  >
    Post
  </button>

</div>

</div>
</div>
</div>
</div>
</div>
<ConfirmDialog
  open={showDeleteConfirm}
  title="Delete this photo?"
  message="This action cannot be undone. The photo will be permanently removed."
  confirmLabel="Delete"
  onConfirm={() => {
    setShowDeleteConfirm(false);
    handleDelete();
  }}
  onCancel={() => setShowDeleteConfirm(false)}
/>
</div>
);

}


