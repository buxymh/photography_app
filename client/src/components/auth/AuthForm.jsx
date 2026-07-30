import { Camera } from "lucide-react";

export default function AuthForm({
  children,
  title,
  subtitle,
  footer,
}) {
  return (
    <div className="flex h-full flex-col">

      {/* Header */}

      <header className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-full

              bg-primary

              text-white
            "
          >
            <Camera size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-ink">
              EIDOLENS
            </h2>

            <p className="text-sm text-muted">
              Photography Platform
            </p>
          </div>

        </div>

        <nav className="flex gap-10">

          <button
            className="
              text-sm
              text-muted
              transition
              hover:text-primary
            "
          >
            Home
          </button>

          <button
            className="
              text-sm
              text-muted
              transition
              hover:text-primary
            "
          >
            About
          </button>

        </nav>

      </header>

      {/* Content */}

      <div className="mt-24">

        <p
          className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.28em]
            text-primary
          "
        >
          Welcome Back
        </p>

        <h1
          className="
            mt-4

            text-6xl

            font-black

            leading-none

            text-ink
          "
        >
          {title}
          <span className="text-primary">.</span>
        </h1>

        <p
          className="
            mt-5

            text-lg

            text-muted
          "
        >
          {subtitle}
        </p>

      </div>

      {/* Form */}

      <div className="mt-14">
        {children}
      </div>

      {/* Footer */}

      <div className="mt-auto pt-8">
        {footer}
      </div>

    </div>
  );
}