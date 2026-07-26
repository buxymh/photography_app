import { motion } from "framer-motion";

export default function AuthContainer({
  children,
  illustration,
}) {
  return (
    <div className="min-h-screen bg-[#eef1ed] flex items-center justify-center p-6 overflow-hidden">
      <motion.div
        initial={{
          opacity: 0,
          y: 25,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          relative
          w-full
          max-w-[1550px]
          h-[92vh]
          overflow-hidden
          rounded-[40px]
          bg-[#FAF9F4]
          shadow-[0_35px_90px_rgba(0,0,0,.12)]
        "
      >
        <div className="grid h-full lg:grid-cols-[46%_54%]">
          {/* LEFT */}

          <div
            className="
              relative
              flex
              items-center
              justify-center
              px-20
              py-16
            "
          >
            <div className="w-full max-w-md">
              {children}
            </div>
          </div>

          {/* RIGHT */}

          <div className="hidden lg:block relative">
            {illustration}
          </div>
        </div>
      </motion.div>
    </div>
  );
}