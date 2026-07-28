import { useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Camera,
  Heart,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { AnimatePresence, motion } from "framer-motion";

export default function Login() {
  const { user, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/explore" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      navigate("/explore", { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen w-screen bg-background text-ink flex flex-col justify-between overflow-hidden font-sans select-none p-4 md:px-6 md:pt-5 md:pb-2">
      
      {/* Butter-Smooth Keyframe Animations */}
      <style>{`
@keyframes floatSlow {
  0%, 100% { transform: translateY(0px) rotate(2deg); }
  50% { transform: translateY(-8px) rotate(0.5deg); }
}

@keyframes floatReverse {
  0%, 100% { transform: translateY(0px) rotate(6deg); }
  50% { transform: translateY(6px) rotate(7.5deg); }
}

@keyframes pulseGlow {
  0%, 100% {
    opacity: .3;
    transform: scale(.95);
  }
  50% {
    opacity: .6;
    transform: scale(1.02);
  }
}

.animate-float-slow {
  animation: floatSlow 7s cubic-bezier(.4,0,.2,1) infinite;
}

.animate-float-reverse {
  animation: floatReverse 6s cubic-bezier(.4,0,.2,1) infinite;
}

.animate-pulse-glow {
  animation: pulseGlow 5s cubic-bezier(.4,0,.2,1) infinite;
}

/* NEW */

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-stagger {
  opacity: 0;
  animation: fadeUp .6s ease forwards;
}
      `}</style>

      {/* Decorative Botanical Leaf Accents - Bottom Corners */}
      <div className="absolute bottom-0 left-0 w-32 md:w-44 opacity-25 pointer-events-none select-none transition-opacity duration-700 ease-out hover:opacity-50">
        <svg viewBox="0 0 100 100" fill="none" className="stroke-primary fill-primary/20">
          <path d="M10,90 Q40,40 20,10 Q60,60 90,30" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="10" r="4" />
          <circle cx="90" cy="30" r="4" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-32 md:w-44 opacity-25 pointer-events-none select-none transition-opacity duration-700 ease-out hover:opacity-50">
        <svg viewBox="0 0 100 100" fill="none" className="stroke-primary fill-primary/20">
          <path d="M90,90 Q60,40 80,10 Q40,60 10,30" strokeWidth="2" strokeLinecap="round" />
          <circle cx="80" cy="10" r="4" />
          <circle cx="10" cy="30" r="4" />
        </svg>
      </div>

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between px-2 max-w-7xl w-full mx-auto shrink-0">
<div className="flex items-center gap-3 group cursor-pointer">
  {/* Logo */}
  <div className="h-9 w-9 rounded-full border-2 border-ink flex items-center justify-center p-1 transition-transform duration-700 ease-out group-hover:rotate-180 group-hover:scale-105">
    <div className="h-full w-full rounded-full border border-ink flex items-center justify-center">
      <div className="h-2 w-2 bg-ink rounded-full transition-transform duration-500 ease-out group-hover:scale-125" />
    </div>
  </div>

  <div className="flex flex-col leading-none">
    <span className="font-bold text-xl tracking-tight text-ink transition-colors duration-300 ease-out group-hover:text-primary">
      Pixora
    </span>

    <span className="text-xs text-muted hidden sm:block">
      Photos that inspire. · v1.0.0
    </span>
  </div>
</div>


      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-2 my-auto flex-1 flex items-center min-h-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Login Form Section */}
          <div className="lg:col-span-5 space-y-4 max-w-md mx-auto lg:mx-0 w-full">
            <div
  className="animate-stagger"
  style={{ animationDelay: ".05s" }}
>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight flex items-center gap-2 flex-wrap">
                Welcome
                <span className="relative inline-block text-ink italic font-serif">
                  back
                </span>
              </h1>
              <p className="text-[14px] md:text-sm text-muted mt-1.5">
                Continue capturing and sharing your moments.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Email Input */}
<div
  className="space-y-1 group cursor-text animate-stagger"
  style={{ animationDelay: ".15s" }}
>
                <label className="block text-[14px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                  <input
                    type="email"
                    required
                    autoFocus
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.25 focus:-translate-y-0.5"
                  />
                </div>
              </div>

              {/* Password Input */}
<div
  className="space-y-1 group cursor-text animate-stagger"
  style={{ animationDelay: ".25s" }}
>
                <label className="block text-[14px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-10 py-2.5 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition-colors duration-200"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 transition-transform active:scale-90" />
                    ) : (
                      <Eye className="h-4 w-4 transition-transform active:scale-90" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
<div
  className="text-right animate-stagger"
  style={{ animationDelay: ".35s" }}
>
<Link
  to="/forgot-password"
  className="text-sm text-primary hover:underline"
>
  Forgot your password?
</Link>
              </div>

              {/* Error Message */}
<AnimatePresence>
  {error && (
<motion.div
  initial={{ opacity: 0, y: -8 }}
  animate={{
    opacity: 1,
    y: [0, -2, 2, -2, 0],
    x: [0, -4, 4, -3, 3, 0],
  }}
  exit={{ opacity: 0 }}
  transition={{
    duration: 0.35,
  }}
      className="p-2.5 text-[14px] rounded-xl bg-danger/10 border border-danger/20 text-danger"
    >
      {error}
    </motion.div>
  )}
</AnimatePresence>

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{ animationDelay: ".45s" }}
  className="btn-primary group w-full py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out animate-stagger"
              >
                <Camera className="w-4 h-4 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-110" />
                <span>{loading ? "Logging in..." : "Log in"}</span>
              </button>

              {/* Divider Line */}
<div
  className="relative py-0.5 animate-stagger"
  style={{ animationDelay: ".55s" }}
>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center text-[14px]">
                  <span className="bg-background px-3 text-muted">or</span>
                </div>
              </div>

              {/* Social Login Buttons */}
<div
  className="grid gap-2.5 animate-stagger"
  style={{ animationDelay: ".65s" }}
>
<div className="flex justify-center">
  <GoogleLogin
    theme="outline"
    shape="pill"
    size="large"
    width={320}
    text="continue_with"
    onSuccess={async (credentialResponse) => {
      try {
        await loginWithGoogle(
          credentialResponse.credential
        );
        navigate("/explore", {
          replace: true,
        });
      } catch (err) {
        setError(
          err.response?.data?.error ||
          "Google login failed."
        );
      }
    }}
    onError={() => {
      setError("Google login failed.");
    }}
  />
</div>
              </div>

              {/* Sign up prompt */}
<p
  className="text-center text-[14px] text-muted pt-1 animate-stagger"
  style={{ animationDelay: ".75s" }}
>
                Don't have an account?{" "}
                <Link to="/register" className="font-semibold text-primary hover:underline transition-colors duration-200">
                  Sign up
                </Link>
              </p>
            </form>
          </div>

        {/* Right Side - Balanced Polaroid & Photo Stack Display */}
<div className="lg:col-span-7 hidden lg:flex justify-center relative items-center">
  {/* Organic Soft Backdrop Pulsing Glow */}
  <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse-glow" />

  {/* Stacked Photos Container - Lifted with -translate-y-6 and scaled up to max-w-[470px] */}
  <div className="relative w-full max-w-[470px] aspect-square flex items-center justify-center -translate-y-6">
    
    {/* Backing paper sheet */}
    <div className="absolute w-[82%] h-[82%] bg-[#F8F9F7] dark:bg-card border border-line rounded-lg transform -rotate-6 shadow-md -z-10 transition-transform duration-700 ease-out hover:rotate-[-8deg]" />

    {/* Main Center Polaroid - Expanded width to max-w-[350px] */}
    <div className="animate-float-slow relative bg-white dark:bg-card p-3.5 pb-12 rounded-lg shadow-xl border border-line/60 max-w-[350px] w-full cursor-pointer transition-all duration-700 ease-out hover:scale-105 hover:rotate-0 hover:shadow-2xl hover:z-20 group">
      <div className="overflow-hidden rounded-sm aspect-[4/3] bg-surface relative">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80"
          alt="Scenic coastal road"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        {/* Subtle shine overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </div>
    </div>

    {/* Small Overlay Polaroid - Expanded to w-40 sm:w-44 */}
    <div className="animate-float-reverse absolute bottom-1 -right-1 bg-white dark:bg-card p-3 pb-9 rounded-md shadow-lg border border-line/60 w-40 sm:w-44 cursor-pointer transition-all duration-700 ease-out hover:scale-110 hover:rotate-3 hover:z-30 hover:shadow-2xl group">
      {/* Washi Tape Accent */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-primary/30 backdrop-blur-sm transform -rotate-3 transition-transform duration-500 ease-out group-hover:rotate-0" />
      <div className="overflow-hidden rounded-sm aspect-square bg-surface">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80"
          alt="Photographer taking photo"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
      </div>
      <div className="absolute bottom-2 right-2 text-muted">
        <Heart className="w-3.5 h-3.5 fill-primary/20 text-primary transition-transform duration-500 ease-out group-hover:scale-125 group-hover:fill-primary" />
      </div>
    </div>

    {/* Sticky Note */}
    <div className="absolute bottom-2 -left-1 bg-[#F9F6EE] dark:bg-surface text-ink p-3 rounded-lg shadow-md border border-line/40 transform -rotate-3 max-w-[155px] transition-all duration-500 ease-out hover:rotate-0 hover:scale-105 cursor-default">
      <p className="font-serif italic text-[14px] leading-snug text-ink/80">
        Every photo has a story.
      </p>
    </div>

  </div>
</div>

        </div>
      </main>
    </div>
  );
}








/*
import { useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/explore" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      navigate("/explore", { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-background text-ink flex flex-col justify-between overflow-hidden font-sans select-none">

      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/90 to-background/50 pointer-events-none" />


      <header className="relative z-10 flex items-center justify-between px-8 py-6 md:px-16 max-w-7xl w-full mx-auto">

        <Link to="/" className="font-bold tracking-widest text-lg uppercase text-ink">
          PIXORA
        </Link>


        <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/40 border border-line backdrop-blur-md text-[14px] font-medium text-muted shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>The Photographer's Platform</span>
        </div>


        <div className="w-16 hidden sm:block" />
      </header>


      <main className="relative z-10 max-w-7xl w-full mx-auto px-8 md:px-16 py-8 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          

          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-ink leading-[1.1]">
              Turn every <br />
              <span className="text-primary font-extrabold">photograph</span> <br />
              into a story.
            </h1>

            <p className="text-base md:text-lg text-muted max-w-lg leading-relaxed font-normal">
              Discover breathtaking photography, organize beautiful albums, showcase your portfolio, and connect with photographers from around the world.
            </p>
          </div>


          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-card/60 backdrop-blur-2xl border border-line rounded-3xl p-8 md:p-10 shadow-2xl space-y-6">
              

              <div className="text-center space-y-2">
                <span className="text-[11px] font-bold tracking-widest text-primary uppercase">
                  PIXORA
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                  Welcome back.
                </h2>
                <p className="text-[14px] text-muted">
                  Continue your photography journey with Pixora.
                </p>
              </div>


              <form onSubmit={handleSubmit} className="space-y-4 pt-2">

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-surface/50 border border-line focus:border-primary text-ink text-sm rounded-xl pl-11 pr-4 py-3.5 outline-none transition-all placeholder:text-muted/60"
                  />
                </div>


                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-surface/50 border border-line focus:border-primary text-ink text-sm rounded-xl pl-11 pr-11 py-3.5 outline-none transition-all placeholder:text-muted/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>


                <div className="flex items-center justify-between text-[14px] pt-1">
                  <label className="flex items-center gap-2 text-muted cursor-pointer hover:text-ink transition-colors">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-line bg-surface text-primary focus:ring-primary h-3.5 w-3.5"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    className="text-primary hover:underline font-medium"
                  >
                    Forgot password?
                  </button>
                </div>


                {error && (
                  <div className="p-3 text-[14px] rounded-xl bg-danger/10 border border-danger/20 text-danger">
                    {error}
                  </div>
                )}


                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-3.5 px-6 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-all duration-200 disabled:opacity-50 mt-2"
                >
                  <span>{loading ? "Signing in..." : "Continue"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>


                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-line/60" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase">
                    <span className="bg-card/80 px-2 text-muted rounded-full">
                      OR
                    </span>
                  </div>
                </div>


                <div className="text-center text-[14px] text-muted">
                  New to Pixora?{" "}
                  <Link
                    to="/register"
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1"
                  >
                    Create account &rarr;
                  </Link>
                </div>
              </form>
            </div>
          </div>

        </div>
      </main>


      <footer className="relative z-10 px-8 py-6 text-center text-[14px] text-muted/70">
        &copy; {new Date().getFullYear()} Pixora. All rights reserved.
      </footer>
    </div>
  );
}
*/