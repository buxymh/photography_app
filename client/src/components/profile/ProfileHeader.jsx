import { Link } from "react-router-dom";
import { MapPin, Pencil } from "lucide-react";
import ProfileStats from "./ProfileStats";
import Avatar from "../common/Avatar";

function ProfileHeader({ profile, isOwnProfile }) {
  return (
<div
  className="
    relative
    overflow-hidden
    rounded-xl
    border
    border-line
    bg-card
    px-5
    sm:px-8
    lg:pl-22
    lg:pr-32
    py-7
    lg:py-9
    flex
    flex-col
    lg:flex-row
    items-center
    gap-6
    lg:gap-10
  "
>
      {/* Decorative circle */}

      <div
        className="
          absolute
          -right-24
          -top-24
          w-80
          h-80
          rounded-full
          bg-primary-light/60
          blur-3xl
        "
      />

      {/* Left */}

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative">
          <Avatar
            url={profile.avatar_url}
            username={profile.username}
            size="w-28 h-28 sm:w-36 sm:h-36 lg:w-48 lg:h-48"
          />

          {isOwnProfile && (
            <Link
              to="/settings"
              className="
                absolute
                bottom-2
                right-2
                w-10
                h-10
                rounded-full
                bg-primary
                text-white
                flex
                items-center
                justify-center
                shadow-md
                hover:bg-primary-dark
                transition-colors
              "
            >
              <Pencil size={16} />
            </Link>
          )}
        </div>

        {(profile.city || profile.country) && (
          <p className="flex items-center gap-2 mt-4 text-muted text-sm">
            <MapPin size={14} />

            {[profile.city, profile.country]
              .filter(Boolean)
              .join(", ")}
          </p>
        )}
      </div>

      {/* Center */}

      <div className="relative z-10 flex-1 text-center lg:text-left">
        <h2 className="font-display text-2xl font-bold text-ink">
          {profile.display_name || profile.username}
        </h2>

        <p className="mt-2 text-muted">
          @{profile.username}
        </p>

        <p className="mt-1 text-sm text-muted">
          Joined{" "}
          {new Date(profile.joined_at).toLocaleDateString(
            "en-US",
            {
              month: "long",
              year: "numeric",
            }
          )}
        </p>

        {profile.bio && (
          <p className="mt-5 max-w-2xl leading-7 text-ink/80 italic">
            {profile.bio}
          </p>
        )}

        {isOwnProfile && (
          <Link
            to="/settings"
            className="
              inline-flex
              mt-8
              px-4
              py-2
              rounded-full
              bg-primary-light
              text-primary-dark
              font-medium
              hover:brightness-95
              transition-all
            "
          >
            Edit Profile
          </Link>
        )}
      </div>

      {/* Right */}

      <ProfileStats
    photos={profile.photos_count}
    albums={profile.albums_count}
    likes={profile.likes_received}
/>
    </div>
  );
}

export default ProfileHeader;