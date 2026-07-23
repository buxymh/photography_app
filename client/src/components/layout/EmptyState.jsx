import { Camera } from "lucide-react";

export default function EmptyState({
  icon,
  title,
  description,
  button,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">

      <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center text-primary mb-6">
        {icon ?? <Camera size={36} />}
      </div>

      <h2 className="text-2xl font-semibold text-ink">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-md text-muted leading-relaxed">
          {description}
        </p>
      )}

      {button && (
        <div className="mt-8">
          {button}
        </div>
      )}

    </div>
  );
}