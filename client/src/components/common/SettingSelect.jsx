export default function SettingSelect({
  label,
  value,
  onChange,
  children,
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-ink">
        {label}
      </label>

      <select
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
          outline-none
          transition
          focus:border-primary
        "
      >
        {children}
      </select>
    </div>
  );
}