import { motion } from "framer-motion";
export default function ToggleSwitch({
  checked,
  onChange,
  disabled = false,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`
        relative
        inline-flex
        h-7
        w-12
        items-center
        rounded-full
        transition-colors
        duration-300
        ${
          checked
            ? "bg-primary"
            : "bg-line"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      <motion.span
    layout
    transition={{
        type: "spring",
        stiffness: 500,
        damping: 30,
    }}
    className={`
        absolute
        h-5
        w-5
        rounded-full
        bg-white
        shadow
        ${checked ? "left-6" : "left-1"}
    `}
/>
    </button>
  );
}