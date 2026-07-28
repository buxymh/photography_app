export default function SettingInput({
  label,
  value,
  onChange,
  readOnly,
  placeholder = "",
  type = "text",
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
        className="
          w-full
          rounded-2xl
          border
          border-line
          bg-background
          px-4
          py-3
          outline-none
          transition
          focus:border-primary
          bg-surface
          text-muted
          cursor-default
        "
      />
    </div>
  );
}