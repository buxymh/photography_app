import EmptyState from "../layout/EmptyState";
import PhotoCard from "./PhotoCard";

export default function PhotoGrid({
  photos = [],
  onPhotoClick,
}) {
  if (photos.length === 0) {
    return (
      <EmptyState
        title="Nothing to display"
        description="There are no photos to show here yet."
      />
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        2xl:grid-cols-4
        3xl:grid-cols-5
        gap-5
        lg:gap-6
      "
    >
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          onClick={onPhotoClick}
        />
      ))}
    </div>
  );
}