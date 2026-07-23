import { AlertTriangle } from "lucide-react";

export default function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred.",
  buttonText = "Try Again",
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div
        className="
          w-20
          h-20
          rounded-full
          bg-red-100
          flex
          items-center
          justify-center
          mb-6
        "
      >
        <AlertTriangle
          size={40}
          className="text-red-500"
        />
      </div>

      <h2 className="text-2xl font-semibold text-ink">
        {title}
      </h2>

      <p className="mt-3 max-w-md text-muted">
        {description}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="
            mt-8
            px-6
            py-3
            rounded-xl
            bg-primary
            text-white
            hover:bg-primary-hover
            transition
          "
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}