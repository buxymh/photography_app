import { Camera, BookOpen, Heart } from "lucide-react";
import { motion } from "framer-motion";

function Stat({ icon: Icon, value, label }) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-4"
    >
      <div
        className="
          w-12
          h-12
          rounded-xl
          bg-primary-light
          flex
          items-center
          justify-center
          shrink-0
        "
      >
        <Icon
          size={20}
          className="text-primary"
        />
      </div>

      <div>
        <p className="text-2xl font-bold text-ink">
          {value}
        </p>

        <p className="text-sm text-muted">
          {label}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProfileStats({
  photos,
  albums,
  likes,
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="
  bg-card
  border
  border-line
  rounded-xl
  px-6
  py-6
  w-[240px]
  shadow-sm
"
    >
      <div className="font-display space-y-4">

        <Stat
          icon={Camera}
          value={photos}
          label="Photos"
        />

        <div className="border-t border-line" />

        <Stat
          icon={BookOpen}
          value={albums}
          label="Albums"
        />

        <div className="border-t border-line" />

        <Stat
          icon={Heart}
          value={likes}
          label="Likes received"
        />

      </div>
    </motion.div>
  );
}