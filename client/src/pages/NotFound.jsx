import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import eidolensLogo from "../assets/logo/eidolens_green_logo.svg";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-ink px-6 text-center">
      <img src={eidolensLogo} alt="Eidolens" className="h-12 w-12 mb-8" />

      <h1 className="font-display font-bold text-7xl sm:text-8xl text-primary/20 mb-2">
        404
      </h1>
      <h2 className="font-display font-bold text-2xl mb-3">
        This page doesn't exist
      </h2>
      <p className="text-muted max-w-sm mb-8">
        The page you're looking for may have been moved, renamed, or never
        existed in the first place.
      </p>

      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
        >
          Back to home
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-line text-sm font-semibold hover:bg-surface transition-colors"
        >
          <Compass size={16} /> Explore
        </Link>
      </div>
    </div>
  );
}

export default NotFound;