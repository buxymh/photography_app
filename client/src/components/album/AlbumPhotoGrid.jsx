import AlbumPhotoCard from "./AlbumPhotoCard";

function AlbumPhotoGrid({
  photos,
  isOwner,
  onOpenPhoto,
  onRemovePhoto,
}) {
  if (photos.length === 0) {
    return (
      <div
        className="
          py-20
          flex
          flex-col
          items-center
          justify-center
          text-center
        "
      >
        <p className="text-lg font-semibold text-ink">
          This album is empty
        </p>

        <p className="mt-2 text-sm text-muted">
          Add some photos to get started.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        gap-5
      "
    >
      {photos.map((entry) => (
        <AlbumPhotoCard
          key={entry.photo_id}
          photo={entry.photos}
          isOwner={isOwner}
          onOpen={onOpenPhoto}
          onRemove={onRemovePhoto}
        />
      ))}
    </div>
  );
}

export default AlbumPhotoGrid;