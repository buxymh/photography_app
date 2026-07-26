import { motion } from "framer-motion";
import {
  Camera,
  Sparkles,
  Heart,
} from "lucide-react";

import heroImage from "../../assets/auth/hero.jpg";

export default function AuthIllustration() {
  return (
    <div className="relative h-full overflow-hidden">

      {/* Image */}

      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/20" />

      {/* Organic white shape */}

      <svg
        className="absolute left-0 top-0 h-full w-[45%]"
        viewBox="0 0 320 900"
        preserveAspectRatio="none"
      >
        <path
          d="
          M310 0
          C180 40 185 145 290 220
          C380 290 350 420 250 470
          C120 535 135 670 235 735
          C315 790 305 875 225 900
          L0 900
          L0 0
          Z
          "
          fill="#FAF9F4"
        />

        <path
          d="
          M290 0
          C160 40 170 145 270 220
          C360 290 330 420 235 470
          C105 535 120 670 220 735
          C300 790 285 875 210 900
          "
          fill="none"
          stroke="#d9d4c8"
          strokeDasharray="8 8"
          strokeWidth="1.5"
        />
      </svg>

      {/* Floating Card */}

      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          absolute
          top-14
          right-14

          rounded-3xl

          border
          border-white/20

          bg-white/15
          backdrop-blur-xl

          px-6
          py-5
        "
      >
        <Camera
          className="text-white"
          size={28}
        />
      </motion.div>

      {/* Bottom Card */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-14
          right-14

          w-72

          rounded-3xl

          border
          border-white/20

          bg-white/15
          backdrop-blur-xl

          p-6
        "
      >
        <div className="flex items-center gap-3">
          <Sparkles
            size={22}
            className="text-[#d7e4d0]"
          />

          <div>
            <p className="font-semibold text-white">
              Featured Collection
            </p>

            <p className="text-sm text-white/70">
              Northern Lights
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-between">
          <div>
            <h3 className="text-3xl font-bold text-white">
              248
            </h3>

            <p className="text-white/60">
              Photos
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-3xl font-bold text-white">
              <Heart size={20} />
              18K
            </h3>

            <p className="text-white/60">
              Likes
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}