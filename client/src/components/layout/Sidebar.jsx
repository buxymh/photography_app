import {
  Camera,
  Compass,
  User,
  Bell,
  Settings,
  Trophy,
  ImagePlus,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import Avatar from "../common/Avatar";

//const CURRENT_USER_ID = "housses_id";

export default function Sidebar() {

  const { user: currentUser } = useAuth();

  if (!currentUser) return null;

  const items = [
    {
      name: "Profile",
      path: `/profile/${currentUser.id}`,
      icon: User,
    },
    {
      name: "Explore",
      path: "/explore",
      icon: Compass,
    },
    {
      name: "Challenges",
      path: "/challenges",
      icon: Trophy,
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: Bell,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        bottom-0
        w-18
        lg:w-22
        border
        border-line
        bg-card/95
        backdrop-blur-xl
        shadow-lg
        flex
        flex-col
        items-center
        py-6
        z-50
      "
    >
      {/* Logo */}

      <div className="flex flex-col items-center mb-10">
        <div
          className="
            relative
            w-14
            h-14
            rounded-full
            flex
            items-center
            justify-center
          "
        >
          <span
            className="
              absolute
              left-0
              w-1
              h-8
              rounded-full
              bg-primary
            "
          />

          <Camera
            size={24}
            className="text-primary"
          />
        </div>

        <span
          className="
            mt-2
            text-[11px]
            tracking-[0.18em]
            font-semibold
            text-muted
            mb-0
          "
        >
          EIDOLENS
        </span>
      </div>

      {/* Navigation */}

      <nav className="flex flex-col gap-3 flex-1">
        {items.map(({ path, icon: Icon, name }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `
                group
                relative
                w-12
                h-12
                rounded-xl
                flex
                items-center
                justify-center
                transition-all
                duration-300
                ${
                  isActive
                    ? "bg-primary-light text-primary ring-1 ring-primary/20 shadow-sm"
                    : "text-muted hover:bg-surface hover:text-primary hover:scale-105 hover:-translate-y-0.5"
                }
              `
            }
          >
            <Icon size={22} />

            <span
className="
  absolute
  left-[72px]
  whitespace-nowrap
  rounded-xl
  bg-card
  text-ink
  border
  border-line
  shadow-lg
  text-xs
  px-3
  py-1.5
  opacity-0
  translate-x-2
  pointer-events-none
  transition-all
  duration-200
  group-hover:opacity-100
  group-hover:translate-x-0
"
            >
              {name}
            </span>
          </NavLink>
        ))}
      </nav>

<NavLink
  to={`/profile/${currentUser.id}?tab=upload`}
  state={{ defaultTab: "upload" }}
  className="
    group
    relative
    w-13
    h-13
    rounded-xl
    bg-primary
    text-white
    flex
    items-center
    justify-center
    shadow-md
    hover:scale-105
    hover:bg-primary-hover
    transition-all
  "
>
  <ImagePlus size={22} />

  <span
    className="
      absolute
      left-[72px]
      whitespace-nowrap
      rounded-xl
      bg-ink
      text-white
      text-xs
      px-3
      py-1.5
      opacity-0
      translate-x-2
      pointer-events-none
      transition-all
      duration-200
      group-hover:opacity-100
      group-hover:translate-x-0
    "
  >
    Upload Photo
  </span>
</NavLink>

      {/* Divider */}

      <div className="w-10 border-t border-line mb-15" />

      {/* Logged User */}

      <div
        className="
          cursor-pointer
          transition-transform
          duration-300
          hover:scale-105
          active:scale-95
        "
      >
        <Avatar
          url={currentUser.avatar_url}
          username={currentUser.username}
          size="w-12 h-12"
        />
      </div>
    </aside>
  );
}