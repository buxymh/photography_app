export default function SettingTextarea({
  label,
  value,
  onChange,
  rows = 4,
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-ink">
        {label}
      </label>

      <textarea
        rows={rows}
        value={value}
        onChange={onChange}
        className="
          w-full
          rounded-2xl
          border
          border-line
          bg-background
          px-4
          py-3
          resize-none
          outline-none
          transition
          focus:border-primary
        "
      />
    </div>
  );
}