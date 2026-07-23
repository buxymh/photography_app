/*
import { X } from "lucide-react";

export default function AlbumDetailSkeleton({
  onClose,
}) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div
        className="
          relative
          w-[95vw]
          max-w-7xl
          h-[92vh]
          bg-card
          rounded-3xl
          border
          border-line
          overflow-hidden
          flex
          flex-col
          animate-pulse
        "
      >
      

        <button
          onClick={onClose}
          className="
            absolute
            top-3
            right-3
            z-50
            w-10
            h-10
            rounded-xl
            border
            border-line
            bg-card
          "
        >
          <X size={18} className="mx-auto text-muted" />
        </button>

        <div className="p-8 overflow-y-auto flex-1">

        
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-6">

              <div className="w-32 h-32 rounded-2xl bg-line" />

              <div>

                <div className="h-8 w-64 rounded bg-line mb-4" />

                <div className="h-5 w-44 rounded bg-line mb-3" />

                <div className="h-4 w-72 rounded bg-line" />

              </div>

            </div>

            <div className="flex gap-3">

              <div className="w-11 h-11 rounded-xl bg-line" />

              <div className="w-11 h-11 rounded-xl bg-line" />

            </div>

          </div>

         

          <div
            className="
              mt-10
              grid
              grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5
              gap-5
            "
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="
                  aspect-square
                  rounded-2xl
                  bg-line
                "
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
*/