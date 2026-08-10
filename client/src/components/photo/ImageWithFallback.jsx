import { useState } from "react";
import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";

function ImageWithFallback({ src, alt, className, ...motionProps }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-surface text-muted ${className}`}
      >
        <ImageOff size={24} />
        <span className="text-xs">Photo unavailable</span>
      </div>
    );
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...motionProps}
    />
  );
}

export default ImageWithFallback;