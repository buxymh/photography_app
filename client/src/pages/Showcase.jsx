import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
} from "framer-motion";
import {
  Camera,
  Sparkles,
  Heart,
  Trophy,
  Clock,
  ArrowRight,
  BookOpen,
  Layers,
  MapPin,
  Compass,
  Share2,
  MessageCircle,
  Calendar,
  Leaf,
  Flame,
  Aperture,
  Maximize2,
  Star,
  Eye,
  Award,
  Pencil,
  User,
  Bell,
  Settings,
  Image as ImageIcon,
  Focus,
} from "lucide-react";

// Smooth spring configuration
const SPRING_PHYSICS = { stiffness: 120, damping: 20, mass: 0.5 };
const EASE_CINEMATIC = [0.16, 1, 0.3, 1];

// Magnetic Button
function MagneticButton({ children, className = "", onClick }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}

// 3D Tilt Card Component
function TiltCard({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, SPRING_PHYSICS);
  const mouseYSpring = useSpring(y, SPRING_PHYSICS);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className={`relative transition-shadow duration-300 hover:shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Animated Heading Word Mask
function AnimatedHeading({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.035, delayChildren: delay },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", damping: 24, stiffness: 100 },
    },
    hidden: { opacity: 0, y: 30, rotateX: -30 },
  };

  return (
    <motion.h2
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`flex flex-wrap gap-x-[0.28em] gap-y-1 ${className}`}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden py-1">
          <motion.span variants={child} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

// Floating Ambient Particles
function FloatingParticle({ delay, x, y, duration = 8 }) {
  return (
    <motion.div
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        opacity: [0.2, 0.6, 0.2],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute w-2 h-2 rounded-full bg-primary/30 blur-[1px] pointer-events-none z-10"
    />
  );
}

export default function Showcase() {
  const navigate = useNavigate();
  const mainContainerRef = useRef(null);

  // Global Mouse Tracking for Hero Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const xPct = e.clientX / innerWidth - 0.5;
    const yPct = e.clientY / innerHeight - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  // Parallax Layer Springs
  const heroImgX1 = useSpring(useTransform(mouseX, [-0.5, 0.5], [-35, 35]), SPRING_PHYSICS);
  const heroImgY1 = useSpring(useTransform(mouseY, [-0.5, 0.5], [-35, 35]), SPRING_PHYSICS);
  const heroImgX2 = useSpring(useTransform(mouseX, [-0.5, 0.5], [45, -45]), SPRING_PHYSICS);
  const heroImgY2 = useSpring(useTransform(mouseY, [-0.5, 0.5], [45, -45]), SPRING_PHYSICS);

  // Global Scroll Progress
  const { scrollYProgress } = useScroll();

  // Hero Scroll Transformation
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -80]);

  // Memory Assembly Transforms
  const memoryBoardRef = useRef(null);
  const { scrollYProgress: boardProgress } = useScroll({
    target: memoryBoardRef,
    offset: ["start end", "center center"],
  });

  const boardSmooth = useSpring(boardProgress, { stiffness: 80, damping: 20 });

  const card1X = useTransform(boardSmooth, [0, 1], [-260, 0]);
  const card1Y = useTransform(boardSmooth, [0, 1], [-180, 0]);
  const card1Rotate = useTransform(boardSmooth, [0, 1], [-22, 0]);

  const card2X = useTransform(boardSmooth, [0, 1], [260, 0]);
  const card2Y = useTransform(boardSmooth, [0, 1], [-150, 0]);
  const card2Rotate = useTransform(boardSmooth, [0, 1], [18, 0]);

  const card3X = useTransform(boardSmooth, [0, 1], [-220, 0]);
  const card3Y = useTransform(boardSmooth, [0, 1], [180, 0]);
  const card3Rotate = useTransform(boardSmooth, [0, 1], [-14, 0]);

  const card4X = useTransform(boardSmooth, [0, 1], [220, 0]);
  const card4Y = useTransform(boardSmooth, [0, 1], [160, 0]);
  const card4Rotate = useTransform(boardSmooth, [0, 1], [16, 0]);

  // Shared Albums Transforms
  const albumsRef = useRef(null);
  const { scrollYProgress: albumProgress } = useScroll({
    target: albumsRef,
    offset: ["start 80%", "center center"],
  });
  const albumSmooth = useSpring(albumProgress, { stiffness: 70, damping: 18 });

  const polaroidLeftRotate = useTransform(albumSmooth, [0, 1], [0, -18]);
  const polaroidLeftX = useTransform(albumSmooth, [0, 1], [0, -90]);
  const polaroidRightRotate = useTransform(albumSmooth, [0, 1], [0, 18]);
  const polaroidRightX = useTransform(albumSmooth, [0, 1], [0, 90]);

  // Explore Cards Data
  const exploreCards = [
    {
      id: 1,
      author: "Youssef Lens",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
      likes: 512,
      comments: 24,
      caption: "Sunset over the alpine lake, where mountains meet serenity.",
      category: "Nature",
      categoryIcon: Leaf,
      date: "Jun 14, 2026",
    },
    {
      id: 2,
      author: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
      likes: 1240,
      comments: 89,
      caption: "Minus 15 degrees at 5 AM. Three hours waiting for summit light.",
      category: "Landscape",
      categoryIcon: Flame,
      date: "May 22, 2026",
    },
    {
      id: 3,
      author: "Aria Chen",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
      likes: 830,
      comments: 42,
      caption: "Midnight reflections in Shinjuku rain. Cyberpunk reality.",
      category: "Night Optics",
      categoryIcon: Aperture,
      date: "Apr 08, 2026",
    },
  ];

  // Diverse Photography Collection for Favorites Background
  const favoritePhotos = [
    "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1564349683136-77e08dba1ef9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <div
      ref={mainContainerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-background text-ink selection:bg-primary selection:text-white overflow-x-hidden"
    >
      {/* 1. NOISE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.025] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* 2. DYNAMIC AMBIENT GLOW */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.12, 0.24, 0.12],
            x: [-60, 60, -60],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[45rem] h-[45rem] rounded-full blur-[160px] bg-primary"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.08, 0.2, 0.08],
            y: [40, -40, 40],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 -right-40 w-[50rem] h-[50rem] rounded-full blur-[180px] bg-primary-hover"
        />
      </div>

      {/* FLOATING SOFT PARTICLES */}
      <FloatingParticle x={12} y={25} delay={0} />
      <FloatingParticle x={82} y={18} delay={2} />
      <FloatingParticle x={45} y={65} delay={4} />
      <FloatingParticle x={20} y={80} delay={1} />

      {/* 3. NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-6 backdrop-blur-md bg-background/60 border-b border-line/40 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => navigate("/")}
          >
            <div className="p-2.5 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              <Camera className="w-5 h-5" />
            </div>
            <span className="font-display text-2xl font-black tracking-tight text-ink">
              EIDOLENS<span className="text-primary">.</span>
            </span>
          </motion.div>

          <div className="flex items-center gap-4">
            <MagneticButton
              onClick={() => navigate("/login")}
              className="font-display px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-colors cursor-pointer"
            >
              Log In
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <section className="relative min-h-screen pt-36 pb-20 flex items-center justify-center z-10 overflow-hidden">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full"
        >
          {/* Hero Content Left */}
          <div className="lg:col-span-6 space-y-8 text-left z-20">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
              className="font-display inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase border border-primary/20 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" /> Capture once. Remember forever.
            </motion.div>

            <AnimatedHeading
              text="Your gallery stores pictures.
                    EIDOLENS preserves memories."
              className="text-4xl sm:text-6xl font-extrabold font-display text-ink leading-[1.1] tracking-tight"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_CINEMATIC }}
              className="font-display text-lg text-muted max-w-xl leading-relaxed italic"
            >
                A community for people who love capturing and appreciating everyday's beauty through photography.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_CINEMATIC }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <MagneticButton
                onClick={() => navigate("/register")}
                className="font-display px-8 py-4 rounded-xl bg-primary text-white font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/25 hover:bg-primary-hover transition-all cursor-pointer"
              >
                Organize Your Memories
                <ArrowRight className="w-5 h-5" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Hero Layer Composition */}
          <div className="lg:col-span-6 relative h-[540px] w-full flex items-center justify-center">
            <div className="relative w-full max-w-lg h-full flex items-center justify-center perspective-[1200px]">
              
              {/* Back Layer */}
              <motion.div
                style={{ x: heroImgX1, y: heroImgY1 }}
                initial={{ opacity: 0, scale: 0.8, rotate: -14 }}
                animate={{ opacity: 1, scale: 0.9, rotate: -10 }}
                transition={{ duration: 1, ease: EASE_CINEMATIC }}
                className="absolute -top-4 -left-6 w-64 p-3.5 bg-card/70 backdrop-blur-md rounded-xl shadow-xl border border-line/60 pointer-events-none filter blur-[1.5px] opacity-75"
              >
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-surface">
                  <img
                    src="https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=600&q=80"
                    alt="Depth photo 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-sans mt-2 text-center text-xs text-muted italic">"Foggy Horizons"</p>
              </motion.div>

              {/* Foreground Layer */}
              <motion.div
                style={{ x: heroImgX2, y: heroImgY2 }}
                initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
                animate={{ opacity: 1, scale: 1, rotate: 6 }}
                transition={{ duration: 1, delay: 0.15, ease: EASE_CINEMATIC }}
                className="absolute top-10 right-0 w-72 p-4 bg-card rounded-[2.2rem] shadow-2xl border border-primary/30 z-20 overflow-hidden cursor-pointer group"
              >
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", repeatDelay: 3 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none z-30"
                />

                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-surface relative">
                  <img
                    src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80"
                    alt="Santorini Hero"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 flex flex-col justify-end">
                    <span className="text-xs text-primary-light flex items-center gap-1 font-semibold">
                      <MapPin className="w-3.5 h-3.5" /> Santorini • Golden Hour
                    </span>
                  </div>
                </div>
                <div className="font-sans mt-3 text-center text-ink text-sm font-semibold italic">
                  "Light meets the Aegean Sea"
                </div>
              </motion.div>

              {/* Center Main Card */}
              <TiltCard className="w-72 p-4 bg-card/90 backdrop-blur-xl rounded-[2.2rem] shadow-2xl border border-line z-30">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-surface relative">
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    alt="Alpine Lake"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-bold">
                    Raw Frame
                  </div>
                </div>
                <div className="font-sans mt-3 text-center text-ink text-sm font-semibold italic">
                  "Silence on Lake Braies"
                </div>
              </TiltCard>

            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MEMORY ASSEMBLY BOARD                                                  */}
      {/* ========================================================================= */}
      <section ref={memoryBoardRef} className="py-32 relative z-10 border-t border-line/60 bg-surface/30">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-4">
          <div className="font-display inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" /> Signature Assembly
          </div>
          <AnimatedHeading
            text="Organize every photo with purpose."
            className="font-display text-3xl sm:text-5xl font-extrabold text-ink justify-center text-center"
          />
          <p className="font-display text-muted text-lg max-w-xl mx-auto italic">
            Upload the things you find  beautiful • intresting • remarkable
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 relative min-h-[500px]">
          <motion.div
            style={{ x: card1X, y: card1Y, rotate: card1Rotate }}
            className="p-4 bg-card rounded-xl border border-line shadow-xl flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-surface">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
                alt="Memory 1"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-2.5 py-0.5 rounded-full">
                Summer 2025
              </span>
              <h4 className="font-display text-base font-bold text-ink mt-2">Coastal Serenity</h4>
              <p className="font-sans text-xs text-muted italic mt-1 leading-relaxed">
                "Quiet morning before the tide rolled in."
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ x: card2X, y: card2Y, rotate: card2Rotate }}
            className="p-4 bg-card rounded-xl border border-line shadow-xl flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-surface">
              <img
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80"
                alt="Memory 2"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-2.5 py-0.5 rounded-full">
                Autumn Trail
              </span>
              <h4 className="font-display text-base font-bold text-ink mt-2">Gold in the Pines</h4>
              <p className="font-sans text-xs text-muted italic mt-1 leading-relaxed">
                "Sunlight filtering through crisp morning mist."
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ x: card3X, y: card3Y, rotate: card3Rotate }}
            className="p-4 bg-card rounded-xl border border-line shadow-xl flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-surface">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
                alt="Memory 3"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-2.5 py-0.5 rounded-full">
                City Echoes
              </span>
              <h4 className="font-display text-base font-bold text-ink mt-2">Dusk in Tokyo</h4>
              <p className="font-sans text-xs text-muted italic mt-1 leading-relaxed">
                "Neon reflections fading into quiet side streets."
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ x: card4X, y: card4Y, rotate: card4Rotate }}
            className="p-4 bg-card rounded-xl border border-line shadow-xl flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-surface">
              <img
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80"
                alt="Memory 4"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-2.5 py-0.5 rounded-full">
                Expedition
              </span>
              <h4 className="font-display text-base font-bold text-ink mt-2">Kyoto Bamboo Solitude</h4>
              <p className="font-sans text-xs text-muted italic mt-1 leading-relaxed">
                "Hearing only the wind move through the leaves."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. REFINED PROFILE SECTION (SCREENSHOT PRECISE RECREATION)               */}
      {/* ========================================================================= */}
      <section className="py-28 relative z-10 overflow-hidden bg-surface/20 border-t border-line/60">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading and Description Text */}
          <div className="lg:col-span-4 space-y-6">
            <div className="font-display inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" /> Refined Profile View
            </div>

            <AnimatedHeading
              text="Your profile is your online photo notebook."
              className="font-display text-4xl sm:text-6xl font-extrabold text-ink leading-tight"
            />

            <p className="font-display text-muted text-base sm:text-lg leading-relaxed italic">
              Your profile brings together your photographs, locations, collections, and personal journey in one place—making it easy to revisit moments that matter.
            </p>
          </div>

          {/* Right Column: Exact Profile Layout Mockup */}
          <div className="lg:col-span-8 w-full">
            <TiltCard className="w-full bg-slate-50/70 dark:bg-card/90 rounded-[2rem] border border-line/80 shadow-2xl overflow-hidden p-3 sm:p-5">
              
              <div className="flex gap-3 sm:gap-4">
                
                {/* Left Sidebar Mockup */}
                <div className="hidden sm:flex flex-col items-center justify-between py-4 px-2 bg-white dark:bg-surface rounded-xl border border-line/50 w-11 flex-shrink-0 text-muted shadow-sm">
                  <div className="flex flex-col items-center gap-4">
                    <div className="text-primary pb-1 border-b border-line/30">
                      <Camera className="w-4 h-4" />
                    </div>
                    <div className="p-1.5 rounded-xl bg-primary-light text-primary">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <Compass className="w-3.5 h-3.5 hover:text-ink cursor-pointer" />
                    <Trophy className="w-3.5 h-3.5 hover:text-ink cursor-pointer" />
                    <Bell className="w-3.5 h-3.5 hover:text-ink cursor-pointer" />
                    <Settings className="w-3.5 h-3.5 hover:text-ink cursor-pointer" />
                  </div>
                  <div className="flex flex-col items-center gap-2.5">
                    <div className="p-1.5 rounded-xl bg-primary text-white shadow-md">
                      <ImageIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-6 h-6 rounded-full overflow-hidden border border-line">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                        alt="Mini avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Main Profile Area */}
                <div className="flex-1 min-w-0 space-y-4">
                  
                  {/* Section Title */}
                  <h2 className="text-xl font-extrabold text-ink tracking-tight">
                    Profile
                  </h2>

                  {/* Profile Info Main Card */}
                  <div className="bg-white dark:bg-surface rounded-xl p-4 sm:p-5 border border-line/60 shadow-sm flex flex-col md:flex-row items-start justify-between gap-5">
                    
                    {/* Left: Avatar with Pencil Button & Location */}
                    <div className="flex flex-col items-center gap-2 flex-shrink-0">
                      <div className="relative">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-slate-200 dark:border-line shadow-inner">
                          <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
                            alt="John Doe"
                            className="font-display w-full h-full object-cover"
                          />
                        </div>
                        <button className="absolute bottom-1 right-1 p-1.5 rounded-full bg-primary text-white shadow-md border border-white dark:border-surface">
                          <Pencil className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[11px] text-muted font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" /> Sidi Bel-Abbes, ALGERIA
                      </span>
                    </div>

                    {/* Middle: Name, handle, joined date, bio & Edit Button */}
                    <div className="flex-1 space-y-2.5">
                      <div>
                        <h3 className="font-display text-xl sm:text-xl font-black text-ink leading-tight">
                          John Doe
                        </h3>
                        <p className="text-xs text-muted font-medium">@houssem</p>
                        <p className="text-[11px] text-muted/70">Joined July 2026</p>
                      </div>

                      <p className="text-xs text-ink/80 italic font-mono px-2.5 py-1.5 rounded-lg line-clamp-2">
                        "capturing moments, preserving memories."
                      </p>

                      <button className="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-card hover:bg-slate-200 text-ink text-xs font-bold border border-line/80 transition-colors">
                        Edit Profile
                      </button>
                    </div>

                    {/* Right: Floating Stats Card */}
                    <div className="w-full md:w-44 bg-slate-50/90 dark:bg-card/90 rounded-xl p-3 border border-line/60 shadow-inner space-y-2.5 flex-shrink-0">
                      
                      {/* Photos Stat Row */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                          <Camera className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-ink leading-none">6</p>
                          <p className="text-[10px] text-muted font-medium mt-0.5">Photos</p>
                        </div>
                      </div>

                      <div className="h-px bg-line/40" />

                      {/* Albums Stat Row */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-ink leading-none">1</p>
                          <p className="text-[10px] text-muted font-medium mt-0.5">Albums</p>
                        </div>
                      </div>

                      <div className="h-px bg-line/40" />

                      {/* Likes Received Stat Row */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                          <Heart className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-ink leading-none">2</p>
                          <p className="text-[10px] text-muted font-medium mt-0.5">Likes received</p>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Sub-Navigation Tabs */}
                  <div className="flex items-center justify-start gap-8 border-b border-line/60 text-xs font-semibold px-2 pt-1">
                    <span className="text-primary font-bold border-b-2 border-primary pb-2 flex items-center gap-1.5 cursor-pointer">
                      Photos
                    </span>
                    <span className="text-muted hover:text-ink pb-2 transition-colors cursor-pointer">Favorites</span>
                    <span className="text-muted hover:text-ink pb-2 transition-colors cursor-pointer">Albums</span>
                    <span className="text-muted hover:text-ink pb-2 transition-colors cursor-pointer">Upload</span>
                  </div>

                  {/* Photo Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface border border-line/60 shadow-sm group">
                      <img
                        src="https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=400&q=80"
                        alt="Clear Blue Sky"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface border border-line/60 shadow-sm group">
                      <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
                        alt="Pink Sunset Clouds"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface border border-line/60 shadow-sm group">
                      <img
                        src="https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?auto=format&fit=crop&w=400&q=80"
                        alt="City Street Sunset"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface border border-line/60 shadow-sm group">
                      <img
                        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80"
                        alt="Nature Waterfall"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>

                </div>

              </div>

            </TiltCard>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. EXPLORE SECTION                                                        */}
      {/* ========================================================================= */}
      <section className="py-32 bg-surface/40 border-y border-line relative z-10">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold mb-3">
              <Compass className="w-3.5 h-3.5" /> Curated Discovery
            </div>
            <AnimatedHeading
              text="Explore Stories Behind the Lens"
              className="font-display text-3xl sm:text-5xl font-extrabold text-ink"
            />
          </div>
          <p className="font-display text-muted max-w-md text-base leading-relaxed italic">
            Discover real journeys, technical notes, and personal thoughts shared by creators around the globe.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {exploreCards.map((card) => {
            const CatIcon = card.categoryIcon;
            return (
              <TiltCard key={card.id} className="bg-card rounded-[2.2rem] p-5 border border-line/60 cursor-pointer group">
                <div className="relative aspect-[4/3.2] rounded-[1.6rem] overflow-hidden bg-surface mb-4">
                  <img
                    src={card.image}
                    alt={card.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center justify-between px-1 mb-3">
                  <div className="font-display flex items-center gap-3">
                    <img
                      src={card.avatar}
                      alt={card.author}
                      className="w-9 h-9 rounded-full object-cover border border-line"
                    />
                    <span className="font-bold text-ink text-sm">{card.author}</span>
                  </div>

                  <div className="flex items-center gap-3 text-ink font-semibold text-xs">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-primary fill-primary" /> {card.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {card.comments}</span>
                  </div>
                </div>

                <p className="font-sans text-ink text-xs px-1 mb-4 line-clamp-2 leading-relaxed">
                  "{card.caption}"
                </p>

                <div className="font-sans flex items-center justify-between px-1 pt-3 border-t border-line/40 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-light text-primary font-semibold">
                    <CatIcon className="w-3 h-3" /> {card.category}
                  </span>
                  <span className="text-muted flex items-center gap-1"><Calendar className="w-3 h-3" /> {card.date}</span>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ALBUMS SECTION                                                         */}
      {/* ========================================================================= */}
      <section ref={albumsRef} className="py-32 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative h-96 flex items-center justify-center">
            <motion.div
              style={{ x: polaroidLeftX, rotate: polaroidLeftRotate }}
              className="absolute w-64 p-3 bg-card rounded-xl border border-line shadow-xl cursor-pointer"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=500&q=80"
                  alt="Polaroid 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center text-xs text-ink font-semibold mt-2.5 italic">"Nordic Fjord Trip"</p>
            </motion.div>

            <motion.div
              style={{ x: polaroidRightX, rotate: polaroidRightRotate }}
              className="absolute w-64 p-3 bg-card rounded-xl border border-line shadow-xl cursor-pointer"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=500&q=80"
                  alt="Polaroid 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center text-xs text-ink font-semibold mt-2.5 italic">"Autumn Valley Walk"</p>
            </motion.div>

            <div className="relative z-10 w-64 p-3.5 bg-card rounded-xl border border-primary/40 shadow-2xl cursor-pointer">
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
                  alt="Polaroid Main"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center text-xs text-ink font-semibold mt-3 italic">"Collaborative Album Master"</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="font-display inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold">
              <Share2 className="w-3.5 h-3.5" /> Shared Collections
            </div>

            <AnimatedHeading
              text="Create collections together."
              className="font-display text-3xl sm:text-5xl font-extrabold text-ink leading-tight"
            />

            <p className="font-display text-muted text-lg leading-relaxed italic">
              Build collaborative albums with friends and family. Keep every photo from a trip or event together without compromising quality.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FAVORITES SECTION (EVERY GENRE PHOTOGRAPHY BACKDROP)                  */}
      {/* ========================================================================= */}
      <section className="py-36 relative z-10 border-y border-line/80 overflow-hidden bg-background">
        
        {/* Continuous Photo Scroll Backdrop featuring ALL Photography Genres */}
        <div className="absolute inset-0 flex items-center opacity-35 pointer-events-none select-none">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, duration: 38, ease: "linear" }}
            className="flex gap-6 w-max"
          >
            {[...favoritePhotos, ...favoritePhotos].map((photoUrl, idx) => (
              <div
                key={idx}
                className="w-72 h-48 sm:w-80 sm:h-56 rounded-xl overflow-hidden flex-shrink-0 shadow-lg border border-line/50 relative group"
              >
                <img
                  src={photoUrl}
                  alt={`Photography genre ${idx}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Side Soft Fade Gradients */}
        <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

        {/* Glass Box with Message */}
        <div className="max-w-4xl mx-auto px-6 relative z-20 text-center">
          <div className="p-8 sm:p-14 rounded-[2.5rem] bg-card/90 backdrop-blur-xl border border-primary/40 shadow-2xl space-y-6">
            <div className="font-display inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-bold uppercase tracking-wider shadow-sm">
              <Focus className="w-4 h-4 text-primary" /> Photography without limits.
            </div>

            <AnimatedHeading
              text="From deep space astrophotography to street action—everything you look for lives here."
              className="font-display text-3xl sm:text-5xl font-extrabold text-ink justify-center text-center leading-tight"
            />

            <p className="font-display text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed italic">
              Landscapes, wildlife, portraits, architecture, macro, astrophotography, street photography—every style has a place on EIDOLENS.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CHALLENGES SECTION                                                     */}
      {/* ========================================================================= */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="font-display inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold mb-3">
                <Trophy className="w-3.5 h-3.5" /> Creative Growth Arenas
              </div>
              <AnimatedHeading
                text="Keep improving through creative challenges."
                className="font-display text-3xl sm:text-5xl font-extrabold text-ink"
              />
            </div>
            <p className="font-display text-muted max-w-md text-base leading-relaxed italic">
              Participate in themed photography challenges, discover new ideas, and learn from the community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Live Arena Prompt Card */}
            <TiltCard className="lg:col-span-7 bg-card border border-primary/40 rounded-[2.5rem] p-8 flex flex-col justify-between">
              <div>
                <div className="font-display flex items-center justify-between text-xs font-bold mb-6">
                  <span className="px-3 py-1 rounded-full bg-primary text-white tracking-wider uppercase">
                    Challenge #48
                  </span>
                  <span className="font-display flex items-center gap-1.5 text-primary px-3 py-1 rounded-full bg-primary-light">
                    <Clock className="w-3.5 h-3.5" /> 03d : 14h Remaining
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold text-ink mb-3">
                  "Shadows & Long Light"
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6 italic">
                  Capture high-contrast shadows and low-angle golden light. Focus on geometric interplay and subtle silhouettes created by everyday street elements.
                </p>
              </div>

              <div className="pt-6 border-t border-line/60 flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted block">Creative Grant</span>
                  <span className="font-display text-xl font-black text-ink">2000.00 DZD</span>
                </div>
                <div className="text-xs text-muted font-medium italic">
                  Active submission window open
                </div>
              </div>
            </TiltCard>

            {/* Earned Community Badges */}
            <div className="lg:col-span-5 bg-card border border-line rounded-[2.5rem] p-8 flex flex-col justify-between">
              <h4 className="font-display text-xl font-bold text-ink mb-4">Earned Community Badges</h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "Golden Hour Master", desc: "Top voted sunset photo", icon: Star },
                  { title: "Quiet Observer", desc: "10 minimal submissions", icon: Eye },
                  { title: "Curator Choice", desc: "Featured in monthly gallery", icon: Award },
                  { title: "Pioneer", desc: "Early EIDOLENS storyteller", icon: Trophy },
                ].map((badge, idx) => {
                  const BIcon = badge.icon;
                  return (
                    <div key={idx} className="p-4 rounded-xl bg-surface/60 border border-line/50 text-center space-y-2">
                      <div className="w-10 h-10 rounded-full bg-primary-light text-primary mx-auto flex items-center justify-center">
                        <BIcon className="w-5 h-5" />
                      </div>
                      <h5 className="font-display text-xs font-bold text-ink">{badge.title}</h5>
                      <p className="font-sans text-[10px] text-muted italic">{badge.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. FINAL CINEMATIC CTA                                                    */}
      {/* ========================================================================= */}
      <section className="py-36 relative z-10 bg-surface/60 border-t border-line text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <AnimatedHeading
            text="Every meaningful photograph deserves a place you'll want to revisit."
            className="font-display text-4xl sm:text-6xl font-extrabold text-ink justify-center text-center leading-tight"
          />

          <p className="font-display text-muted text-lg max-w-xl mx-auto leading-relaxed italic">
            Create your account and start building a collection that reflects your journey, your memories, and your perspective.
          </p>

          <MagneticButton
            onClick={() => navigate("/register")}
            className="font-display px-10 py-5 rounded-xl bg-primary text-white font-bold text-lg shadow-2xl shadow-primary/25 hover:bg-primary-hover transition-colors inline-flex items-center gap-3 cursor-pointer"
          >
            Create Your Account
            <ArrowRight className="w-5 h-5" />
          </MagneticButton>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FOOTER                                                                 */}
      {/* ========================================================================= */}
      <footer className="font-display py-16 bg-card border-t border-line relative z-10 text-xs text-muted">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary text-white font-bold">
                <Camera className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-ink tracking-tight">
                EIDOLENS<span className="text-primary">.</span>
              </span>
            </div>
            <p className="leading-relaxed italic">
              A curated digital sanctuary where raw captures evolve into timeless memories.
            </p>
          </div>

          <div>
            <h5 className="text-ink font-semibold mb-3 text-sm">Navigation</h5>
            <ul className="space-y-2">
              <li><button onClick={() => navigate("/explore")} className="hover:text-primary transition-colors cursor-pointer">Explore Gallery</button></li>
              <li><button onClick={() => navigate("/login")} className="hover:text-primary transition-colors cursor-pointer">Log In</button></li>
              <li><button onClick={() => navigate("/register")} className="hover:text-primary transition-colors cursor-pointer">Create Account</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-ink font-semibold mb-3 text-sm">Platform</h5>
            <ul className="space-y-2">
              <li><span>PRO Membership</span></li>
              <li><span>Privacy Policy</span></li>
              <li><span>Terms of Service</span></li>
            </ul>
          </div>

          <div>
            <h5 className="text-ink font-semibold mb-3 text-sm">Community</h5>
            <p className="leading-relaxed">Built for storytellers, artists, and memory keepers worldwide.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} EIDOLENS Inc. All rights reserved.</p>
          <p className="italic text-muted">Designed for storytellers.</p>
        </div>
      </footer>
    </div>
  );
}