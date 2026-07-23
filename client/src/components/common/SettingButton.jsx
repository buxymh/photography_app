export default function SettingButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5
        py-2.5
        rounded-xl
        bg-primary
        text-white
        font-medium
        transition-all
        duration-200

        ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "hover:opacity-90 active:scale-[0.98]"
        }

        ${className}
      `}
    >
      {children}
    </button>
  );
}