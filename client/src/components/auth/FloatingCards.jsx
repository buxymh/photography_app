import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Camera,
  Eye,
} from "lucide-react";

export default function FloatingCards() {
  return (
    <>
      {/* Card 1 */}

      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [-2, 0, -2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-24
          right-20
          w-72
          rounded-3xl
          border
          border-white/10
          bg-white/8
          backdrop-blur-2xl
          shadow-2xl
          overflow-hidden
        "
      >
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700"
          className="h-44 w-full object-cover"
        />

        <div className="p-5">

          <p className="font-semibold text-white">
            Northern Lights
          </p>

          <p className="text-sm text-white/60 mt-1">
            by @mohamed
          </p>

          <div className="flex gap-6 mt-5 text-white/80">

            <div className="flex items-center gap-2">
              <Heart size={17} />
              <span>1.2k</span>
            </div>

            <div className="flex items-center gap-2">
              <MessageCircle size={17} />
              <span>86</span>
            </div>

            <div className="flex items-center gap-2">
              <Eye size={17} />
              <span>7k</span>
            </div>

          </div>

        </div>
      </motion.div>

      {/* Card 2 */}

      <motion.div
        animate={{
          y: [0, 16, 0],
          rotate: [3, 1, 3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-24
          right-52
          w-56
          rounded-3xl
          border
          border-white/10
          bg-white/8
          backdrop-blur-2xl
          shadow-xl
          p-5
        "
      >
        <div className="flex items-center gap-4">

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-primary/30
              flex
              items-center
              justify-center
            "
          >
            <Camera className="text-white" />
          </div>

          <div>

            <p className="text-white font-semibold">
              1,248
            </p>

            <p className="text-white/60 text-sm">
              Photos Shared
            </p>

          </div>

        </div>
      </motion.div>

      {/* Card 3 */}

      <motion.div
        animate={{
          x: [0, 12, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-44
          left-16
          rounded-full
          border
          border-white/10
          bg-white/10
          backdrop-blur-xl
          px-5
          py-3
          text-white
          shadow-xl
        "
      >
        ✨ Explore thousands of photographers
      </motion.div>
    </>
  );
}