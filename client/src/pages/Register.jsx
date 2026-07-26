import { useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { Country, City } from "country-state-city";
import { 
  User, 
  AtSign, 
  Mail, 
  Lock, 
  Calendar, 
  Eye, 
  EyeOff, 
  UserPlus,
  Heart,  
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const { user, register, registerWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  if (user) {
    return <Navigate to="/explore" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

try {
  const response = await register({
    display_name: fullName,
    username,
    email,
    password,
    date_of_birth: dob,
    country,
    city,
  });
  console.log(response);
  navigate("/verify-email", {
    replace: true,
    state: {
      email: response.user.email,
    },
  });
  console.log("Email being passed:", response.user.email);
} catch (err) {
  setError(err.response?.data?.error || "Unable to create account.");
} finally {
  setLoading(false);
}
  }

const countries = Country.getAllCountries();

const cities = country
  ? City.getCitiesOfCountry(country)
  : [];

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
          0%, 100% { opacity: 0.3; transform: scale(0.95); }
          50% { opacity: 0.6; transform: scale(1.02); }
        }
        .animate-float-slow {
          animation: floatSlow 7s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-float-reverse {
          animation: floatReverse 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-pulse-glow {
          animation: pulseGlow 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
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
          {/* Logo Mark */}
          <div className="h-9 w-9 rounded-full border-2 border-ink flex items-center justify-center p-1 transition-transform duration-700 ease-out group-hover:rotate-180 group-hover:scale-105">
            <div className="h-full w-full rounded-full border border-ink flex items-center justify-center">
              <div className="h-2 w-2 bg-ink rounded-full transition-transform duration-500 ease-out group-hover:scale-125" />
            </div>
          </div>
          <span className="font-bold text-xl tracking-tight text-ink transition-colors duration-300 ease-out group-hover:text-primary">Pixora</span>
          <span className="text-[14.5px] text-muted font-normal hidden sm:inline ml-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            Photos that inspire.
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-2 my-auto flex-1 flex items-center min-h-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Register Form Section */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-3 max-w-md mx-auto lg:mx-0 w-full">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight flex items-center gap-2 flex-wrap">
                Join this
                <span className="relative inline-block text-ink italic font-serif">
                community
                </span>
              </h1>
              <p className="text-[14.5px] md:text-sm text-muted mt-1">
                Start sharing and discovering amazing visual stories.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5">
              {/* Row 1: Full Name & Username */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Full Name Input */}
                <div className="space-y-1 group cursor-text">
                  <label className="block text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                    Full name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
                </div>

                {/* Username Input */}
                <div className="space-y-1 group cursor-text">
                  <label className="block text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                    Username
                  </label>
                  <div className="relative">
                    <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="janedoe"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Date of Birth */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Email Input */}
                <div className="space-y-1 group cursor-text">
                  <label className="block text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
                </div>

                {/* Date of Birth Input */}
                <div className="space-y-1 group cursor-text">
                  <label className="block text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                    Date of birth
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>

<div className="grid grid-cols-2 gap-2.5">

  {/* Country */}

  <div className="space-y-1">
    <label className="block text-[14.5px] font-semibold text-ink">
      Country
    </label>

    <select
      required
      value={country}
      onChange={(e) => {
        setCountry(e.target.value);
        setCity("");
      }}
      className="
        w-full
        bg-card
        border
        border-line
        hover:border-primary/60
        focus:border-primary
        rounded-xl
        px-3
        py-2
        text-sm
        outline-none
        transition-all
      "
    >
      <option value="">Select country</option>

      {countries.map((country) => (
        <option
          key={country.isoCode}
          value={country.isoCode}
        >
          {country.name}
        </option>
      ))}
    </select>
  </div>

  {/* City */}

  <div className="space-y-1">
    <label className="block text-[14.5px] font-semibold text-ink">
      City
    </label>

    <select
      required
      disabled={!country}
      value={city}
      onChange={(e) => setCity(e.target.value)}
      className="
        w-full
        bg-card
        border
        border-line
        hover:border-primary/60
        focus:border-primary
        rounded-xl
        px-3
        py-2
        text-sm
        outline-none
        transition-all
        disabled:opacity-50
      "
    >
      <option value="">Select city</option>

      {cities.map((city) => (
        <option
        key={city.latitude + city.longitude}
          value={city.name}
        >
          {city.name}
        </option>
      ))}
    </select>
  </div>

</div>

              {/* Password Input */}
              <div className="space-y-1 group cursor-text">
                <label className="block text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-10 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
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

              {/* Error Message */}
              {error && (
                <div className="p-2 text-[14.5px] rounded-xl bg-danger/10 border border-danger/20 text-danger animate-shake">
                  {error}
                </div>
              )}

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary group w-full py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out mt-1"
              >
                <UserPlus className="w-4 h-4 transition-transform duration-500 ease-out group-hover:scale-110" />
                <span>{loading ? "Creating account..." : "Create account"}</span>
              </button>

              {/* Divider Line */}
              <div className="relative py-0.5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center text-[14.5px]">
                  <span className="bg-background px-3 text-muted">or</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid gap-2.5">
                <div className="flex justify-center">
  <GoogleLogin
    theme="outline"
    shape="pill"
    size="large"
    width={320}
    text="signup_with"
    onSuccess={async (credentialResponse) => {
      try {
        await registerWithGoogle(
          credentialResponse.credential
        );

        navigate("/explore", {
          replace: true,
        });
      } catch (err) {
        setError(
          err.response?.data?.error ||
          "Google registration failed."
        );
      }
    }}
    onError={() => {
      setError("Google registration failed.");
    }}
  />
</div>
        {/*        <button
                  type="button"
                  className="btn-secondary py-2 px-3 rounded-xl text-[14.5px] font-medium flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-out"
                >
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 ease-out hover:scale-110" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Google</span>
                </button>
        */}
              </div>
        
              {/* Log in prompt */}
              <p className="text-center text-[14.5px] text-muted pt-1">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-primary hover:underline transition-colors duration-200">
                  Log in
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
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80"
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
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80"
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