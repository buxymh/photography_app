import { Calendar, Images, Globe, Lock } from "lucide-react";

import Avatar from "../common/Avatar";

function AlbumHeader({
  album,
  isMember,
  onOpenMenu,
  onOpenProfile,
}) {

  return (
    <div
      className="
        flex
        flex-col
        gap-6
        pb-6
        border-b
        border-line
      "
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <h2
            className="
              text-3xl
              font-bold
              text-ink
              truncate
            "
          >
            {album.title}
          </h2>

          <div
            className="
              mt-3
              flex
              flex-wrap
              items-center
              gap-4
              text-sm
              text-muted
            "
          >
            <span className="flex items-center gap-1.5">
              {album.visibility === "private" ? (
                <Lock size={15} />
              ) : (
                <Globe size={15} />
              )}

              {album.visibility === "private"
                ? "Private"
                : "Public"}
            </span>

            <span className="flex items-center gap-1.5">
              <Calendar size={15} />

              {new Date(
                album.created_at
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>

            <span className="flex items-center gap-1.5">
              <Images size={15} />

              {album.album_photos.length}{" "}
              {album.album_photos.length === 1
                ? "photo"
                : "photos"}
            </span>
          </div>
        </div>
      {isMember && (
        <button
          onClick={onOpenMenu}
          className="
            mr-6
            -translate-y-5
            w-10
            h-10
            rounded-xl
            border
            border-line
            flex
            items-center
            justify-center
            text-xl
            text-muted
            hover:bg-primary-light
            hover:text-primary
            transition-all
          "
        >
          ⋮
        </button>
        )}
      </div>

      <div className="flex items-center gap-3">
        {album.album_members.map((member) => (
<div
  key={member.user_id}
  onClick={() => onOpenProfile(member.user_id)}
  className="
    flex
    items-center
    gap-2
    cursor-pointer
  rounded-xl
  px-2
  py-1
  hover:bg-primary-light
  transition
  "
>
            <Avatar
              url={member.users.avatar_url}
              username={member.users.username}
              size="w-10 h-10"
            />

            <div>
              <p
                className="
                  text-sm
                  font-semibold
                  text-ink
                "
              >
                {member.users.username}
              </p>

              <p
                className="
                  text-xs
                  text-muted
                  capitalize
                "
              >
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlbumHeader;