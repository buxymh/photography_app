/*
import {
  Images,
  Heart,
  BookOpen,
  Upload,
} from "lucide-react";

import { motion, LayoutGroup } from "framer-motion";

const icons = {
  photos: Images,
  favorites: Heart,
  albums: BookOpen,
  upload: Upload,
};

export default function ProfileTabs({
  tabs,
  activeTab,
  onChange,
}) {
  return (
    <LayoutGroup>
      <div
        className="
          w-full
          mt-3
          mb-5
          grid
          grid-cols-4
          gap-2
          rounded-xl
          border
          border-line
          bg-card
          p-2
          shadow-sm
        "
      >
        {tabs.map((tab) => {
          const Icon = icons[tab];
          const active = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => onChange(tab)}
              className="
                relative
                flex
                items-center
                justify-center
                gap-2
                overflow-hidden
                py-2
text-sm
font-medium
              "
            >
              {active && (
                <motion.div
                  layoutId="active-profile-tab"
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 35,
                  }}
                  className="
                    absolute
                    inset-0
                    rounded-xl
                    bg-primary-light
                  "
                />
              )}

              <Icon
                size={18}
                className={`
                  relative
                  z-10
                  transition-colors
                  duration-200
                  ${
                    active
                      ? "text-primary"
                      : "text-muted"
                  }
                `}
              />

              <span
                className={`
                  relative
                  z-10
                  capitalize
                  transition-colors
                  duration-200
                  ${
                    active
                      ? "text-primary"
                      : "text-muted"
                  }
                `}
              >
                {tab}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
*/
/*
import { useMemo } from "react";

export default function ProfileTabs({
  tabs,
  activeTab,
  onChange,
}) {
  const activeIndex = useMemo(
    () => tabs.findIndex((tab) => tab === activeTab),
    [tabs, activeTab]
  );

  const indicatorWidth = 100 / tabs.length;

  return (
    <div className="mt-2 mb-4">
      <div className="relative border-b border-line">

        {// Tabs }

        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onChange(tab)}
              className="
                py-3
                text-sm
                font-medium
                text-center
                capitalize
                transition-colors
                duration-200
              "
            >
              <span
                className={
                  activeTab === tab
                    ? "text-primary"
                    : "text-muted hover:text-ink"
                }
              >
                {tab}
              </span>
            </button>
          ))}
        </div>

        {// Sliding underline }

        <div
          className="absolute bottom-0 left-0 h-0.5 pointer-events-none"
          style={{
            width: `${indicatorWidth}%`,
            transform: `translateX(${activeIndex * 100}%)`,
            transition: "transform 400ms ease-in-out",//"transform 800ms cubic-bezier(0.25,1,0.5,1)",
          }}
        >
          <div className="mx-auto w-12 h-full rounded-full bg-primary" />
        </div>

      </div>
    </div>
  );
}

*/

import { useMemo } from "react";

export default function ProfileTabs({
  tabs,
  activeTab,
  onChange,
  rightContent,
}) {
  const activeIndex = useMemo(
    () => tabs.findIndex((tab) => tab === activeTab),
    [tabs, activeTab]
  );

  const indicatorWidth = 100 / tabs.length;

  return (
    <div className="mt-3.5 mb-4.5">

      <div className="flex items-end justify-between gap-6">

        {/* Tabs */}

        <div className="font-display relative flex-1 border-b border-line">

          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
            }}
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onChange(tab)}
                className="
                  py-3
                  text-sm
                  font-medium
                  text-center
                  capitalize
                  transition-colors
                  duration-200
                "
              >
                <span
                  className={
                    activeTab === tab
                      ? "text-primary"
                      : "text-muted hover:text-ink"
                  }
                >
                  {tab}
                </span>
              </button>
            ))}
          </div>

          {/* Sliding underline */}

          <div
            className="absolute bottom-0 left-0 h-0.5 pointer-events-none"
            style={{
              width: `${indicatorWidth}%`,
              transform: `translateX(${activeIndex * 100}%)`,
              transition: "transform 400ms ease-in-out",
            }}
          >
            <div className="mx-auto w-12 h-full rounded-full bg-primary" />
          </div>

        </div>

        {/* Right side */}

        {rightContent}

      </div>

    </div>
  );
}