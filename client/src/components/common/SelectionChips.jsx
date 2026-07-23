import { motion } from "framer-motion";

export default function SelectionChips({
    options,
    value,
    onChange,
    rounded = "full",
    className = "",
}) {
    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {options.map((option) => {
                const selected = option.value === value;

                return (
                    <motion.button
                        key={option.value ?? "none"}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onChange(option.value)}
                        className={`
                            relative
                            overflow-hidden
                            px-4
                            py-2
                            border
                            transition-colors
                            ${
                                rounded === "xl"
                                    ? "rounded-xl"
                                    : "rounded-full"
                            }
                            ${
                                selected
                                    ? "bg-primary border-primary text-white"
                                    : "bg-card border-line bg-card text-ink hover:bg-surface"
                            }
                        `}
                    >
                        {selected && (
                            <motion.div
                                layoutId={`selection-${rounded}`}
                                transition={{
                                    type: "spring",
                                    stiffness: 45,
                                    damping: 30,
                                }}
                                className="
                                    absolute
                                    inset-0
                                    bg-primary
                                "
                            />
                        )}
                        <span className="relative z-10">
    {option.label}
</span>
                    </motion.button>
                );
            })}
        </div>
    );
}