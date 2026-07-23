export default function SettingSwitch({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <h4 className="font-medium text-ink">
          {label}
        </h4>

        {description && (
          <p className="text-sm text-muted mt-1">
            {description}
          </p>
        )}
      </div>

      <button
        onClick={() => onChange(!checked)}
        className={`
          relative
          w-12
          h-7
          rounded-full
          transition-colors
          ${
            checked
              ? "bg-primary"
              : "bg-line"
          }
        `}
      >
        <span
          className={`
            absolute
            top-1
            h-5
            w-5
            rounded-full
            bg-white
            transition-all
            ${
              checked
                ? "left-6"
                : "left-1"
            }
          `}
        />
      </button>
    </div>
  );
}