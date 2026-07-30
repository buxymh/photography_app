/*
import { motion } from "framer-motion";

export default function AuthCard({
  children,
  title,
  subtitle,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 60,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="
        relative
        w-full
        max-w-[520px]
        overflow-hidden
        rounded-[36px]
        border
        border-white/40
        bg-card/85
        backdrop-blur-3xl
        shadow-[0_35px_90px_rgba(0,0,0,0.18)]
      "
    >
  //    { Decorative lighting }

      <div
        className="
          absolute
          -top-28
          -right-28
          h-72
          w-72
          rounded-full
          bg-primary/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -bottom-32
          -left-32
          h-72
          w-72
          rounded-full
          bg-sage-light/50
          blur-[130px]
          pointer-events-none
        "
      />

   //   { Border highlight }

      <div
        className="
          absolute
          inset-0
          rounded-[36px]
          bg-gradient-to-br
          from-white/20
          via-transparent
          to-transparent
          pointer-events-none
        "
      />

    //  {Content}

      <div className="relative z-10 px-10 py-12">

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .15,
          }}
        >
          <p
            className="
              text-xs
              font-semibold
              tracking-[0.35em]
              uppercase
              text-primary
            "
          >
            EIDOLENS
          </p>

          <h1
            className="
              mt-4
              text-4xl
              font-bold
              leading-tight
              text-ink
            "
          >
            {title}
          </h1>

          <p
            className="
              mt-4
              text-muted
              leading-7
            "
          >
            {subtitle}
          </p>
        </motion.div>

        <div className="mt-10">

          {children}

        </div>

      </div>
    </motion.div>
  );
}
*/
