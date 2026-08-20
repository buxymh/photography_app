import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Globe, Mail, BookOpen, Users, Trophy, Compass } from "lucide-react";
import eidolensLogo from "../assets/logo/eidolens_white_logo.svg";
import { useEffect, useState } from "react";

const galleryPhotos = [
  { src: "images/falls.jpg" },
  { src: "images/bhar.jpg" },
  { src: "images/labib.jpg" },
  { src: "images/street_bw.jpg" },
  { src: "images/petitvichy_sky.jpg" },
  { src: "images/architecture.jpeg" },
  { src: "images/tlemcen_fall.jpg" },
  { src: "images/cat.jpg" },
  { src: "images/droits.jpg" },
  { src: "images/sahra.jpg" },
  { src: "images/wall_art.jpg" },
  { src: "images/stairs.jpeg" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function WindowGallery({ photos }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function measure() {
      setIsMobile(window.innerWidth < 640);

      if (trackRef.current) {
        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        setDistance(Math.max(trackWidth - viewportWidth, 0));
      }
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [photos]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [16, -distance]);

  const cols = isMobile ? 1 : 4;
  const rows = isMobile ? 4 : 3;
  const cells = Array.from({ length: cols * rows });

  return (
    <div ref={containerRef} style={{ height: "300vh" }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        {/* Moving photo strip behind the window grid */}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="absolute inset-0 flex h-full"
        >
          {photos.map((photo, i) => (
            <img
              key={i}
              src={photo.src}
              alt=""
              className="h-full w-screen sm:w-[32vw] object-cover shrink-0"
            />
          ))}
        </motion.div>

        {/* Window pane grid overlay */}
        <div
          className="absolute inset-0 grid pointer-events-none"
          style={{
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
          }}
        >
          {cells.map((_, i) => (
            <div key={i} className="border border-background/25" />
          ))}
        </div>

        {/* Outer frame */}
        <div className="absolute inset-0 pointer-events-none border-[10px] sm:border-[14px] border-ink" />

        {/* Label */}
        <div className="absolute bottom-10 left-6 sm:left-8 z-10">
          <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-background/70 mb-2">
            From the community
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-background">
            Explore the essence
          </h2>
        </div>
      </div>
    </div>
  );
}

const lightTheme = {
  colorScheme: "light",
  "--color-background": "#F9F6F0",
  "--color-card": "#FFFFFF",
  "--color-surface": "#EFE6D8",
  "--color-ink": "#0B1C18",
  "--color-muted": "#5E6D68",
  "--color-primary": "#004437",
  "--color-primary-hover": "#003329",
  "--color-primary-light": "#E3ECE9",
  "--color-accent": "#D5B38E",
  "--color-accent-hover": "#C29E77",
  "--color-accent-light": "#FAF4EC",
  "--color-line": "#E2D5C3",
  "--color-danger": "#b52121",
};

function Showcase() {

  return (
    <div className="min-h-screen bg-background text-ink" style={lightTheme}>
      {/* Header, over the hero */}
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-12 py-7">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={eidolensLogo} alt="Eidolens" className="h-8 w-8" />
            <span className="font-display font-bold text-lg tracking-tight text-white">
              EIDOLENS
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm text-white/80">
            <a href="#explore" className="hover:text-white transition-colors">
              Explore
            </a>
            <a href="#for-you" className="hover:text-white transition-colors">
              For you
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <Link to="/login" className="text-sm text-white/80 hover:text-white transition-colors">
              Sign in
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-white text-ink text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src="images/hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs font-semibold tracking-[0.3em] uppercase text-white/70 mb-6"
          >
            A home for photography
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-display font-bold text-white text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.02]"
          >
            Eidolens
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 max-w-md text-white/80 text-lg"
          >
            Photography as appreciation, not social media.. the photo is the main character.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-10 flex items-center gap-4"
          >
            <Link
              to="/register"
              className="px-7 py-3.5 rounded-xl bg-white text-ink text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Get started
            </Link>

            <a
              href="#explore"
              className="px-7 py-3.5 rounded-xl border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Explore the feed
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#explore"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors"
        >
          <ArrowDown size={20} className="animate-bounce" />
        </motion.a>
      </section>

      {/* Photo window gallery */}
      <section id="explore" className="relative z-10 bg-ink">
        <WindowGallery photos={galleryPhotos} />
      </section>

      {/* Features */}
      <section id="for-you" className="px-6 sm:px-12 py-28 border-t border-line bg-surface/40">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
              What you'll find here
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl max-w-xl mb-16">
              More than a gallery. A whole way of seeing.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
          >
            {[
              { icon: BookOpen, title: "Your own notebook", text: "Turn your profile into a running record of what you've seen. public for the world, or private just for you." },
              { icon: Users, title: "Shared albums", text: "Build a collection with friends.. a trip, a season, a shared obsession. and add to it together." },
              { icon: Trophy, title: "Photography challenges", text: "Take on themed prompts, compare perspectives, and see how differently the same idea can be captured." },
              { icon: Compass, title: "Explore the feed", text: "Skies, streets, animals, strange little details. the world as it looks through someone else's lens." },
            ].map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={fadeUp} transition={{ duration: 0.6 }}>
                <Icon size={22} className="text-primary mb-4" />
                <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-background px-6 sm:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-3xl sm:text-3xl mb-10 max-w-lg"
          >
            Upload the things you find  beautiful • intresting • remarkable
          </motion.h2>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-8 border-t border-white/10">
            <div className="flex items-center gap-2.5">
              <img src={eidolensLogo} alt="Eidolens" className="h-6 w-6" />
              <span className="font-display font-semibold text-sm tracking-tight">EIDOLENS</span>
            </div>

            <div className="flex items-center gap-6 text-sm text-background/60">
              <Link to="/login" className="hover:text-background transition-colors">Sign in</Link>
              <Link to="/register" className="hover:text-background transition-colors">Get started</Link>
            </div>

            <div className="flex items-center gap-4 text-background/60">
              <a href="#" aria-label="Website" className="hover:text-background transition-colors"><Globe size={18} /></a>
              <a
                href="mailto:mohbentaallah10@gmail.com"
  aria-label="Contact"
  className="hover:text-background transition-colors"
>
  <Mail size={18} />
</a>
            </div>
          </div>
<p className="mt-1 text-muted text-xs italic">
  A community for people who love capturing and appreciating 
</p>
<p className="text-muted text-xs italic">
  everyday's beauty through photography.
</p>
          <p className="mt-8 text-xs text-background/40">
            © {new Date().getFullYear()} Eidolens. Photos that inspire.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Showcase;