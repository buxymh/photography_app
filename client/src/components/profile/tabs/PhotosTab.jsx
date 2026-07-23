import PhotoGrid from "../../photo/PhotoGrid";

export default function PhotosTab({
    photos,
    onPhotoClick,
}) {
    return (
        <PhotoGrid
            photos={photos}
            onPhotoClick={onPhotoClick}
        />
    );
}