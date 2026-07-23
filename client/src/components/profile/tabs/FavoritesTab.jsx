import PhotoGrid from "../../photo/PhotoGrid";

export default function FavoritesTab({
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