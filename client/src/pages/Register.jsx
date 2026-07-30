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
import Select from "react-select";
import { Globe, MapPin } from "lucide-react";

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
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  if (user) {
    return <Navigate to="/explore" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

try {
  const response = await register({
  display_name: fullName.trim(),
  username: username.trim(),
  email: email.trim().toLowerCase(),
  password,
  date_of_birth: dob || undefined,
  country: country || undefined,
  city: city || undefined,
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

const countries = Country.getAllCountries().map((country) => ({
  value: country.isoCode,
  label: country.name,
}));

const cities = country
  ? City.getCitiesOfCountry(country).map((city) => ({
      value: city.name,
      label: city.name,
    }))
  : [];

const today = new Date();

const maxBirthDate = new Date(
  today.getFullYear() - 14,
  today.getMonth(),
  today.getDate()
)
  .toISOString()
  .split("T")[0];

const getPasswordStrength = (password) => {
  if (!password)
    return {
      text: "",
      color: "",
      width: "0%",
    };

  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  if (password.length < 6) {
    return {
      text: "Too short",
      color: "bg-danger",
      width: "25%",
    };
  }

  if (!hasNumber && !hasSpecial) {
    return {
      text: "Weak",
      color: "bg-danger",
      width: "40%",
    };
  }

  if (hasNumber !== hasSpecial) {
    return {
      text: "Medium",
      color: "bg-yellow-500",
      width: "70%",
    };
  }

  return {
    text: "Strong",
    color: "bg-primary",
    width: "100%",
  };
};

const passwordStrength = getPasswordStrength(password);

const validateForm = () => {
  const newErrors = {};

  // Full name
  if (fullName.trim().length > 100) {
    newErrors.fullName =
      "Display name must be less than 100 characters.";
  }

  // Username
  if (!username.trim()) {
    newErrors.username = "Username is required.";
  } else if (username.trim().length < 3) {
    newErrors.username =
      "Username must contain at least 3 characters.";
  } else if (username.trim().length > 30) {
    newErrors.username =
      "Username must contain at most 30 characters.";
  } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
    newErrors.username =
      "Only letters, numbers and underscores are allowed.";
  }

  // Email
  if (!email.trim()) {
    newErrors.email = "Email is required.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    newErrors.email = "Invalid email address.";
  }

  // Password
  if (!password) {
    newErrors.password = "Password is required.";
  } else if (password.length < 8) {
    newErrors.password =
      "Password must contain at least 8 characters.";
  } else if (password.length > 100) {
    newErrors.password =
      "Password is too long.";
  }

  // Date of birth
  if (dob) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age =
      today.getFullYear() - birthDate.getFullYear();

    const m =
      today.getMonth() - birthDate.getMonth();

    if (
      m < 0 ||
      (m === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    if (age < 14) {
      newErrors.dob =
        "You must be at least 14 years old.";
    }
  }

  // Country
  if (country && country.length > 100) {
    newErrors.country = "Invalid country.";
  }

  // City
  if (city && city.length > 100) {
    newErrors.city = "City name is too long.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 42,
    paddingLeft: 30,
    borderRadius: 12,
    backgroundColor: "var(--color-card)",
    borderColor: state.isFocused
      ? "var(--color-primary)"
      : "var(--color-line)",
    color: "var(--color-ink)",
    boxShadow: "none",
    transition: "all .25s ease",

    "&:hover": {
      borderColor: "var(--color-primary)",
    },
  }),

  valueContainer: (base) => ({
    ...base,
    color: "var(--color-ink)",
  }),

  singleValue: (base) => ({
    ...base,
    color: "var(--color-ink)",
  }),

  placeholder: (base) => ({
    ...base,
    color: "var(--color-muted)",
  }),

  input: (base) => ({
    ...base,
    color: "var(--color-ink)",
  }),

  menu: (base) => ({
    ...base,
    backgroundColor: "var(--color-card)",
    border: "1px solid var(--color-line)",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,.15)",
    zIndex: 9999,
  }),

  menuList: (base) => ({
    ...base,
    padding: 6,
  }),

  option: (base, state) => ({
    ...base,
    borderRadius: 8,
    cursor: "pointer",
    transition: "all .2s ease",

    backgroundColor: state.isSelected
      ? "var(--color-primary)"
      : state.isFocused
      ? "var(--color-primary-light)"
      : "transparent",

    color: state.isSelected
      ? "#fff"
      : "var(--color-ink)",

    "&:active": {
      backgroundColor: "var(--color-primary-light)",
    },
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--color-muted)",

    "&:hover": {
      color: "var(--color-primary)",
    },
  }),

  clearIndicator: (base) => ({
    ...base,
    color: "var(--color-muted)",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
  }),
};

  return (
    <div className="h-screen w-screen bg-background text-ink flex flex-col justify-between overflow-hidden font-sans select-none p-4 md:px-6 md:pt-3 md:pb-2">
      
      {/* Butter-Smooth Keyframe Animations */}
<style>{`
  @keyframes floatSlow {
    0%,100% { transform:translateY(0) rotate(2deg); }
    50% { transform:translateY(-8px) rotate(.5deg); }
  }

  @keyframes floatReverse {
    0%,100% { transform:translateY(0) rotate(6deg); }
    50% { transform:translateY(6px) rotate(7.5deg); }
  }

  @keyframes pulseGlow {
    0%,100% { opacity:.3; transform:scale(.95); }
    50% { opacity:.6; transform:scale(1.02); }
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

  @keyframes shakeError {
    0%{transform:translateX(0)}
    20%{transform:translateX(-6px)}
    40%{transform:translateX(6px)}
    60%{transform:translateX(-4px)}
    80%{transform:translateX(4px)}
    100%{transform:translateX(0)}
  }

  .animate-error{
    animation:shakeError .45s ease;
  }

  @keyframes fadeUp{
    from{
      opacity:0;
      transform:translateY(18px);
    }
    to{
      opacity:1;
      transform:translateY(0);
    }
  }

  .animate-stagger{
    opacity:0;
    animation:fadeUp .55s ease forwards;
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
    <span className="font-display font-bold text-xl tracking-tight text-ink transition-colors duration-300 ease-out group-hover:text-primary">
      EIDOLENS
    </span>

    <span className="font-sans text-xs text-muted hidden sm:block">
      Photos that inspire. · v1.0.0
    </span>
  </div>
</div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-2 my-auto flex-1 flex items-center min-h-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Register Form Section */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-3 max-w-md mx-auto lg:mx-0 w-full">
            <div
  className="animate-stagger"
  style={{ animationDelay: "0.05s" }}
>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight flex items-center gap-2 flex-wrap">
                Join this
                <span className="font-display relative inline-block text-ink italic font-serif">
                community
                </span>
              </h1>
              <p className="font-sans text-[14.5px] md:text-sm text-muted mt-1">
                Start sharing and discovering amazing visual stories.
              </p>
            </div>

<form
  onSubmit={handleSubmit}
  className="font-sans space-y-2.5 animate-stagger"
  style={{ animationDelay: ".15s" }}
>
              {/* Row 1: Full Name & Username */}
<div
  className="grid grid-cols-2 gap-2.5 animate-stagger"
  style={{ animationDelay: ".25s" }}
>
                {/* Full Name Input */}
                <div className="space-y-1 group cursor-text">
                  <label className="block  text-[14.5px] font-semibold text-ink group-hover:text-primary/90 group-focus-within:text-primary transition-colors duration-300 ease-out">
                    Full name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-hover:text-primary/80 group-focus-within:text-primary transition-colors duration-300 ease-out pointer-events-none" />
                    <input
                      type="text"
                      required
                      autoFocus
                      placeholder="Display Name"
                      value={fullName}
onChange={(e) => {
  setFullName(e.target.value);

  if (errors.fullName) {
    setErrors((prev) => ({
      ...prev,
      fullName: "",
    }));
  }
}}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
                  {errors.fullName && (
  <p className="text-xs text-danger mt-1">
    {errors.fullName}
  </p>
)}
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
                      placeholder="username"
                      value={username}
onChange={(e) => {
  setUsername(e.target.value);

  if (errors.username) {
    setErrors((prev) => ({
      ...prev,
      username: "",
    }));
  }
}}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
{errors.username && (
  <p className="text-[11px] text-danger">
    {errors.username}
  </p>
)}
                </div>
              </div>

              {/* Row 2: Email & Date of Birth */}
<div
  className="grid grid-cols-2 gap-2.5 animate-stagger"
  style={{ animationDelay: ".35s" }}
>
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
onChange={(e) => {
  setEmail(e.target.value);

  if (errors.email) {
    setErrors((prev) => ({
      ...prev,
      email: "",
    }));
  }
}}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
{errors.email && (
  <p className="text-xs text-danger mt-1">
    {errors.email}
  </p>
)}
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
  max={maxBirthDate}
  value={dob}
onChange={(e) => {
  setDob(e.target.value);

  if (errors.dob) {
    setErrors((prev) => ({
      ...prev,
      dob: "",
    }));
  }
}}
                      className="w-full bg-card border border-line hover:border-primary/60 focus:border-primary text-ink text-sm rounded-xl pl-10 pr-3 py-2 outline-none transition-all duration-300 ease-out placeholder:text-muted/50 shadow-sm hover:shadow-md focus:shadow-md hover:-translate-y-0.5 focus:-translate-y-0.5"
                    />
                  </div>
{errors.dob && (
  <p className="text-xs text-danger mt-1">
    {errors.dob}
  </p>
)}
                </div>
              </div>

<div
  className="grid grid-cols-2 gap-2.5 animate-stagger"
  style={{ animationDelay: ".45s" }}
>

  {/* Country */}

  <div className="space-y-1">
    <label className="block text-[14.5px] font-semibold text-ink">
      Country
    </label>

<div className="relative group">
  <Globe
    className="
      absolute
      left-3.5
      top-1/2
      -translate-y-1/2
      h-4
      w-4
      text-muted
      pointer-events-none
      z-10
      transition-colors
      duration-300
      group-hover:text-primary/80
    "
  />

  <Select
    options={countries}
    value={
      countries.find((c) => c.value === country) ||
      null
    }
onChange={(selected) => {
  setCountry(selected.value);
  setCity("");

  if (errors.country) {
    setErrors((prev) => ({
      ...prev,
      country: "",
    }));
  }
}}
    placeholder="Select country..."
    isSearchable
    styles={selectStyles}
    menuPortalTarget={document.body}
    menuPosition="fixed"
  />
</div>
{errors.country && (
  <p className="text-xs text-danger mt-1">
    {errors.country}
  </p>
)}
  </div>

  {/* City */}

  <div className="space-y-1">
    <label className="block text-[14.5px] font-semibold text-ink">
      City
    </label>

<div className="relative group">
  <MapPin
    className="
      absolute
      left-3.5
      top-1/2
      -translate-y-1/2
      h-4
      w-4
      text-muted
      pointer-events-none
      z-10
      transition-colors
      duration-300
      group-hover:text-primary/80
    "
  />

  <Select
    options={cities}
    value={
      cities.find((c) => c.value === city) ||
      null
    }
onChange={(selected) => {
  setCity(selected.value);

  if (errors.city) {
    setErrors((prev) => ({
      ...prev,
      city: "",
    }));
  }
}}
    placeholder="Select city..."
    isSearchable
    isDisabled={!country}
    styles={selectStyles}
    menuPortalTarget={document.body}
    menuPosition="fixed"
  />
</div>
{errors.city && (
  <p className="text-xs text-danger mt-1">
    {errors.city}
  </p>
)}
  </div>

</div>

              {/* Password Input */}
<div
  className="space-y-1 group cursor-text animate-stagger"
  style={{ animationDelay: ".55s" }}
>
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
onChange={(e) => {
  setPassword(e.target.value);

  if (errors.password) {
    setErrors((prev) => ({
      ...prev,
      password: "",
    }));
  }
}}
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
{errors.password && (
  <p className="text-xs text-danger mt-1">
    {errors.password}
  </p>
)}
                <div className="mt-2 space-y-1">
  <div className="w-full h-1.5 rounded-full bg-line overflow-hidden">
    <div
      className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color}`}
      style={{ width: passwordStrength.width }}
    />
  </div>

  <div className="flex justify-between text-xs">
    <span className="text-muted">
      {passwordStrength.text}
    </span>

    <span className="text-muted">
      Requires:
      <span className={/\d/.test(password) ? "text-primary" : ""}>
        {" "}numbers
      </span>
      {" • "}
      <span
        className={
          /[^A-Za-z0-9]/.test(password)
            ? "text-primary"
            : ""
        }
      >
        special charaters
      </span>
    </span>
  </div>
</div>
              </div>

              {/* Error Message */}
              {error && (
<div
  className="p-2 text-[14.5px] rounded-xl bg-danger/10 border border-danger/20 text-danger animate-error animate-stagger"
  style={{ animationDelay: ".65s" }}
>
                  {error}
                </div>
              )}

              {/* Primary Submit Button */}
<button
  style={{ animationDelay: ".70s" }}
                type="submit"
                disabled={loading}
                className="font-display animate-stagger btn-primary group w-full py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out mt-1"
              >
                <UserPlus className="w-4 h-4 transition-transform duration-500 ease-out group-hover:scale-110" />
                <span>{loading ? "Creating account..." : "Create account"}</span>
              </button>

              {/* Divider Line */}
<div
  className="relative py-0.5 animate-stagger"
  style={{ animationDelay: ".80s" }}
>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center text-[14.5px]">
                  <span className="bg-background px-3 text-muted">or</span>
                </div>
              </div>

              {/* Social Login Buttons */}
<div
  className="grid gap-2.5 animate-stagger"
  style={{ animationDelay: ".90s" }}
>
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
<p
  className="font-sans text-center text-[14.5px] text-muted pt-1 animate-stagger"
  style={{ animationDelay: "1s" }}
>
                Already have an account?{" "}
                <Link to="/login" className="font-display font-semibold text-primary hover:underline transition-colors duration-200">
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