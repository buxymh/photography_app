import { motion } from "framer-motion";
import { Loader2, ArrowRight } from "lucide-react";

export default function AuthButton({
  children,
  loading = false,
  disabled = false,
  type = "submit",
}) {
  return (
    <motion.button
      type={type}
      disabled={loading || disabled}
      whileHover={
        !loading && !disabled
          ? {
              y: -2,
              scale: 1.01,
            }
          : {}
      }
      whileTap={
        !loading && !disabled
          ? {
              scale: 0.985,
            }
          : {}
      }
      transition={{
        duration: 0.18,
      }}
      className="
        group
        relative
        w-full
        overflow-hidden
        rounded-2xl
        bg-primary
        py-4
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:shadow-[0_18px_45px_rgba(85,104,74,.35)]
        disabled:cursor-not-allowed
        disabled:opacity-70
      "
    >
      {/* Background shine */}

      <motion.div
        initial={{
          x: "-100%",
        }}
        whileHover={{
          x: "120%",
        }}
        transition={{
          duration: 0.9,
        }}
        className="
          absolute
          inset-y-0
          w-24
          bg-white/20
          blur-xl
          -skew-x-12
        "
      />

      {/* Content */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-center
          gap-3
        "
      >
        {loading ? (
          <>
            <Loader2
              size={20}
              className="animate-spin"
            />

            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>{children}</span>

            <motion.div
              className="group-hover:translate-x-1 transition-transform"
            >
              <ArrowRight size={18} />
            </motion.div>
          </>
        )}
      </div>
    </motion.button>
  );
}