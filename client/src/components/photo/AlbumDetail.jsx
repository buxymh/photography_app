import { useEffect, useState, useRef } from "react";
import {
  getAlbumById,
  updateAlbum,
  deleteAlbum,
  removePhotoFromAlbum,
  addPhotoToAlbum,
} from "../../api/albums.api";
import { getPhotosByUserId } from "../../api/photos.api";
import PhotoDetail from "./PhotoDetails";
import AlbumHeader from "../album/AlbumHeader";
import AlbumMenu from "../album/AlbumMenu";
import RenameAlbumModal from "../album/RenameAlbumModal";
import InviteMembersModal from "../album/InviteMembersModal";
import RemoveMembersModal from "../album/RemoveMembersModal";
import ConfirmDialog from "../common/ConfirmDialog";
import toast from "react-hot-toast";
import EmptyState from "../layout/EmptyState";
import { Images } from "lucide-react";
import ErrorState from "../layout/ErrorState";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AlbumDetail({ albumId, onClose, onDeleted, onAlbumUpdated }) {
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const { user } = useAuth();
  const [showAddPhotos, setShowAddPhotos] = useState(false);

  const [myPhotos, setMyPhotos] = useState([]);

  const menuRef = useRef(null);

  const [showMenu, setShowMenu] = useState(false);

  const [showRenameModal, setShowRenameModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showRemoveMembersModal, setShowRemoveMembersModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const navigate = useNavigate();

  function openProfile(userId) {
    onClose();
    navigate(`/profile/${userId}`);
  }

  useEffect(() => {
    loadAlbum();
  }, [albumId]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function loadAlbum() {
    setLoading(true);
    setError(false);

    getAlbumById(albumId)
      .then((response) => {
        setAlbum(response.data);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  if (loading) {
    return null; // later you can replace this with an Album skeleton
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
        <div className="w-[95vw] max-w-5xl rounded-xl bg-card border border-line p-10">
          <ErrorState
            title="Couldn't load album"
            description="Please check your connection and try again."
            onRetry={loadAlbum}
          />
        </div>
      </div>
    );
  }

  if (!album) return null;

  const isOwner = album.owner_id === user?.id;
  const isMember = album.album_members.some((m) => m.user_id === user?.id);

  const availablePhotos = myPhotos.filter(
    (photo) => !album.album_photos.some((entry) => entry.photo_id === photo.id)
  );

  const handleOpenAddPhotos = () => {
    setShowMenu(false);

    getPhotosByUserId(user.id)
      .then((response) => {
        setMyPhotos(response.data);
        setShowAddPhotos(true);
      })
      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong.");
      });
  };

  const handleRemovePhoto = (photoId) => {
    removePhotoFromAlbum({ album_id: album.id, photo_id: photoId })
      .then(() => {
        loadAlbum();
        toast.success("Photo removed.");
        onAlbumUpdated?.();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong.");
      });
  };

  const handleAddPhoto = (photoId) => {
    addPhotoToAlbum({ album_id: album.id, photo_id: photoId })
      .then(() => {
        loadAlbum();
        toast.success("Photo added to album.");
        onAlbumUpdated?.();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong.");
      });
  };

  const handleSaveTitle = (newTitle) => {
    updateAlbum(albumId, { title: newTitle })
      .then((response) => {
        setAlbum({ ...album, title: response.data.title });
        setShowRenameModal(false);
        toast.success("Album renamed.");
        onAlbumUpdated?.();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong.");
      });
  };

  const handleDeleteAlbum = () => {
    deleteAlbum(album.id)
      .then(() => {
        onDeleted?.(album.id);
        onAlbumUpdated?.();
        onClose();
        toast.success("Album deleted.");
      })
      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong.");
      });
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
        <div className="relative w-[95vw] max-w-7xl h-[92vh] bg-card rounded-xl border border-line overflow-hidden flex flex-col">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-50 w-10 h-10 rounded-xl border border-line bg-card hover:bg-primary-light transition"
          >
            ✕
          </button>

          <div className="p-8 overflow-y-auto flex-1">
            <AlbumHeader
              album={album}
              isMember={isMember}
              onOpenMenu={() => setShowMenu(true)}
              onOpenProfile={openProfile}
            />

            {showAddPhotos && (
              <div className="mt-8">
                <h3 className="font-semibold mb-4">Add Photos</h3>

                {availablePhotos.length === 0 ? (
                  <EmptyState
                    title="No photos available"
                    description="All of your photos are already in this album."
                  />
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {availablePhotos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.img_url}
                        onClick={() => handleAddPhoto(photo.id)}
                        className="aspect-square rounded-xl object-cover cursor-pointer hover:opacity-80 transition"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="mt-8">
              {album.album_photos.length === 0 ? (
                <EmptyState
                  icon={<Images size={36} />}
                  title="This album is empty"
                  description="Add photos to start building this album."
                  button={
                    isOwner && (
                      <button
                        onClick={handleOpenAddPhotos}
                        className="px-5 py-3 rounded-xl bg-primary text-white hover:opacity-90 transition"
                      >
                        Add Photos
                      </button>
                    )
                  }
                />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                  {album.album_photos.map((entry) => (
                    <div
                      key={entry.photo_id}
                      className="relative rounded-xl overflow-hidden border border-line"
                    >
                      <img
                        src={entry.photos.img_url}
                        onClick={() => setSelectedPhotoId(entry.photo_id)}
                        className="w-full aspect-square object-cover cursor-pointer"
                      />

                      {(isOwner || entry.photos.user_id === user?.id) && (
                        <button
                          onClick={() => handleRemovePhoto(entry.photo_id)}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-red-500 hover:text-white transition"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <AlbumMenu
            open={showMenu}
            menuRef={menuRef}
            isOwner={isOwner}
            visibility={album.visibility}
            onRename={() => {
              setShowMenu(false);
              setShowRenameModal(true);
            }}
            onAddPhotos={() => {
              setShowMenu(false);
              handleOpenAddPhotos();
            }}
            onInviteMembers={() => {
              setShowMenu(false);
              setShowInviteModal(true);
            }}
            onRemoveMembers={() => {
              setShowMenu(false);
              setShowRemoveMembersModal(true);
            }}
            onMakePrivate={() => {
              updateAlbum(album.id, {
                visibility: album.visibility === "private" ? "public" : "private",
              })
                .then((response) => {
                  setAlbum({ ...album, visibility: response.data.visibility });
                  toast.success(
                    response.data.visibility === "public"
                      ? "Album is now public."
                      : "Album is now private."
                  );
                  setShowMenu(false);
                  onAlbumUpdated?.();
                })
                .catch((error) => {
                  console.error(error);
                  toast.error("Something went wrong.");
                });
            }}
            onDeleteAlbum={() => {
              setShowMenu(false);
              setShowDeleteConfirm(true);
            }}
          />
        </div>
      </div>

      <RenameAlbumModal
        open={showRenameModal}
        title={album.title}
        onClose={() => setShowRenameModal(false)}
        onSave={handleSaveTitle}
      />

      <InviteMembersModal
        open={showInviteModal}
        album={album}
        onClose={() => setShowInviteModal(false)}
        onInvited={() => {
          loadAlbum();
        }}
      />

      <RemoveMembersModal
        open={showRemoveMembersModal}
        album={album}
        onClose={() => setShowRemoveMembersModal(false)}
        onRemoved={() => {
          loadAlbum();
        }}
      />

      <ConfirmDialog
        open={showDeleteConfirm}
        title="Delete this album?"
        message="This action cannot be undone. The album will be permanently deleted, though photos inside it will not be affected."
        confirmLabel="Delete"
        onConfirm={() => {
          setShowDeleteConfirm(false);
          handleDeleteAlbum();
        }}
        onCancel={() => setShowDeleteConfirm(false)}
      />

      {selectedPhotoId && (
<PhotoDetail
  photoId={selectedPhotoId}
  onClose={() => setSelectedPhotoId(null)}
  onDeleted={() => {
    loadAlbum();
  }}
/>
      )}
    </>
  );
}

export default AlbumDetail;