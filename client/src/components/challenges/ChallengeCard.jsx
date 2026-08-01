import { Award, Clock3 } from "lucide-react";

function ChallengeCard({
  number,
  title,
  description,
  status,
  badge1,
  badge2,
  badge3,
}) {
  return (
    <div
      className="
        bg-card
        border
        border-line
        rounded-2xl
        shadow-sm
        hover:shadow-md
        transition-all
        duration-300
        pr-7
        pl-7
        pt-6
        pb-4
        flex
        flex-col
        gap-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        <span
          className="
            px-3.5
            py-2
            rounded-full
            bg-primary
            text-white
            text-xs
            font-semibold
          "
        >
          Challenge #{number}
        </span>

        <span
          className="
            flex
            items-center
            gap-2
            px-3
            py-1.5
            rounded-full
            bg-primary-light
            text-primary
            text-xs
            font-semibold
          "
        >
          <Clock3 size={14} />
          {status}
        </span>

      </div>

      {/* Body */}

      <div>

        <h2
          className="
            font-display
            text-2xl
            font-bold
            text-ink
            leading-tight
          "
        >
          {title}
        </h2>

        <p
          className="
            mt-2
            text-sm
            text-muted
            italic
            leading-6
          "
        >
          {description}
        </p>

        <button
          disabled
          className="
            mt-8
            px-5
            py-2
            rounded-xl
            bg-primary
            text-white
            text-sm
            font-semibold
            opacity-70
            cursor-not-allowed
          "
        >
          Join Challenge
        </button>

      </div>

{/* Footer */}

<div
  className="
    border-t
    border-line
    pt-4
    pr-18
    pl-18
    grid
    grid-cols-3
    gap-10
    text-center
  "
>

  <div
    className="
      flex
      flex-col
      items-center
      justify-center
      gap-2
      rounded-xl
      bg-yellow-100
      py-3
      px-2
    "
  >
    <Award
      size={20}
      className="text-yellow-700"
    />

    <span
      className="
        text-xs
        font-medium
        text-yellow-800
      "
    >
      {badge1}
    </span>
  </div>

  <div
    className="
      flex
      flex-col
      items-center
      justify-center
      gap-2
      rounded-xl
      bg-slate-200
      py-3
      px-2
    "
  >
    <Award
      size={20}
      className="text-slate-700"
    />

    <span
      className="
        text-xs
        font-medium
        text-slate-700
      "
    >
      {badge2}
    </span>
  </div>

  <div
    className="
      flex
      flex-col
      items-center
      justify-center
      gap-2
      rounded-xl
      bg-orange-100
      py-3
      px-2
    "
  >
    <Award
      size={20}
      className="text-orange-700"
    />

    <span
      className="
        text-xs
        font-medium
        text-orange-700
      "
    >
      {badge3}
    </span>
  </div>

</div>

    </div>
  );
}

export default ChallengeCard;