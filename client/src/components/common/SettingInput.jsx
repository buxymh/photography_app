export default function SettingInput({
  label,
  value,
  onChange,
  readOnly,
  placeholder = "",
  type = "text",
  error,
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-ink">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        placeholder={placeholder}
        className={`
          w-full
          rounded-xl
          border
          px-4
          py-3
          outline-none
          transition-all
          duration-300
          bg-surface
          text-ink
          placeholder:text-muted/50
          ${
            readOnly
              ? "cursor-default"
              : "hover:border-primary/60 focus:border-primary"
          }
          ${
            error
              ? "border-danger focus:border-danger"
              : "border-line"
          }
        `}
      />

      {error && (
        <p className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}