import { X } from "lucide-react";

export default function PhotoDetailsSkeleton({ onClose }) {
  return (
    <div
      className="
        fixed
        inset-0
        z-50
        bg-black/70
        backdrop-blur-sm
        flex
        items-center
        justify-center
        p-6
      "
    >
      <div
        className="
          w-[95vw]
          h-[95vh]
          bg-card
          rounded-3xl
          overflow-hidden
          shadow-2xl
          border
          border-line
          flex
          flex-col
          animate-pulse
        "
      >
        {/* Header */}

        <div
          className="
            h-16
            border-b
            border-line
            flex
            items-center
            justify-between
            px-6
          "
        >
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-muted"
          >
            <X size={20} />
            <span>Close</span>
          </button>

          <div className="flex gap-3">
            <div className="w-24 h-10 rounded-xl bg-line" />
            <div className="w-24 h-10 rounded-xl bg-line" />
          </div>
        </div>

        {/* Body */}

        <div className="flex flex-1 min-h-0">
          {/* Left image */}

          <div
            className="
              w-[66%]
              bg-background
              flex
              items-center
              justify-center
              p-4
            "
          >
            <div
              className="
                w-full
                h-full
                rounded-2xl
                bg-line
              "
            />
          </div>

          {/* Right */}

          <div
            className="
              w-[34%]
              border-l
              border-line
              overflow-y-auto
              px-6
              py-5
              space-y-7
            "
          >
            {/* Author */}

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-line" />

              <div className="flex-1">
                <div className="h-5 w-32 rounded bg-line mb-2" />
                <div className="h-4 w-20 rounded bg-line" />
              </div>
            </div>

            {/* Category */}

            <div>
              <div className="h-3 w-20 rounded bg-line mb-3" />
              <div className="h-8 w-28 rounded-full bg-line" />
            </div>

            {/* Visibility */}

            <div>
              <div className="h-3 w-20 rounded bg-line mb-3" />
              <div className="flex gap-2">
                <div className="h-9 w-24 rounded-xl bg-line" />
                <div className="h-9 w-24 rounded-xl bg-line" />
              </div>
            </div>

            {/* Description */}

            <div>
              <div className="h-3 w-24 rounded bg-line mb-3" />

              <div className="space-y-2">
                <div className="h-4 rounded bg-line" />
                <div className="h-4 rounded bg-line" />
                <div className="h-4 w-3/4 rounded bg-line" />
              </div>
            </div>

            {/* Date */}

            <div className="border-t border-line pt-5">
              <div className="h-4 w-40 rounded bg-line" />
            </div>

            {/* EXIF */}

            <div className="border-t border-line pt-5">
              <div className="h-5 w-40 rounded bg-line mb-5" />

              <div className="space-y-3">
                <div className="h-4 rounded bg-line" />
                <div className="h-4 rounded bg-line" />
                <div className="h-4 rounded bg-line" />
                <div className="h-4 w-2/3 rounded bg-line" />
              </div>
            </div>

            {/* Comments */}

            <div className="border-t border-line pt-5">
              <div className="h-5 w-32 rounded bg-line mb-5" />

              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-line" />

                  <div className="flex-1">
                    <div className="h-4 w-28 rounded bg-line mb-2" />
                    <div className="h-4 rounded bg-line" />
                  </div>
                </div>
              ))}

              <div className="flex gap-3 mt-6">
                <div className="flex-1 h-11 rounded-xl bg-line" />
                <div className="w-24 h-11 rounded-xl bg-line" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}