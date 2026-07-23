import PhotosTab from "./tabs/PhotosTab";
import AlbumsTab from "./tabs/AlbumsTab";
import FavoritesTab from "./tabs/FavoritesTab";
import UploadTab from "./tabs/UploadTab";

import EmptyState from "../layout/EmptyState";

export default function ProfileContent({
  activeTab,
  photos,
  albums,
  favorites,
  selectedPhoto,
  selectedAlbum,
  onUploadSuccess,
}) {
  return (
    <>
      {/* Photos */}

      <div className={activeTab === "photos" ? "block" : "hidden"}>
        {photos.length === 0 ? (
          <EmptyState
            title="No photos yet"
            description="This user hasn't uploaded any photos."
          />
        ) : (
          <PhotosTab
            photos={photos}
            onPhotoClick={selectedPhoto}
          />
        )}
      </div>

      {/* Favorites */}

      <div className={activeTab === "favorites" ? "block" : "hidden"}>
        {favorites.length === 0 ? (
          <EmptyState
            title="No favorite photos"
            description="There are no favorite photos to display."
          />
        ) : (
          <FavoritesTab
            photos={favorites}
            onPhotoClick={selectedPhoto}
          />
        )}
      </div>

      {/* Albums */}

      <div className={activeTab === "albums" ? "block" : "hidden"}>
        {albums.length === 0 ? (
          <EmptyState
            title="No albums yet"
            description="No albums have been created."
          />
        ) : (
          <AlbumsTab
            albums={albums}
            onAlbumClick={selectedAlbum}
          />
        )}
      </div>

      {/* Upload */}

      <div className={activeTab === "upload" ? "block" : "hidden"}>
        <UploadTab
          onUploadSuccess={onUploadSuccess}
        />
      </div>
    </>
  );
}