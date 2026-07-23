import AlbumCard from "../AlbumCard";

export default function AlbumsTab({
  albums,
  onAlbumClick,
}) {
  return (
    <div
  className="
    grid
    grid-cols-1
    md:grid-cols-2
    xl:grid-cols-3
    gap-6
  "
>
      {albums.map((album) => (
        <AlbumCard
          key={album.id}
          album={album}
          onClick={onAlbumClick}
        />
      ))}
    </div>
  );
}