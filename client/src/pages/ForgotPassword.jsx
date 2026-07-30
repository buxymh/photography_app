import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../api/auth.api";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
const [errors, setErrors] = useState({
  email: "",
});

  async function handleSubmit(e) {
    e.preventDefault();
const newErrors = {};

if (!email.trim()) {
  newErrors.email = "Email is required.";
}

if (Object.keys(newErrors).length) {
  setErrors(newErrors);
  return;
}
    setLoading(true);
    setError("");

    try {
      await forgotPassword(email);

      navigate("/reset-password", {
        state: { email },
      });

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Failed to send verification code."
      );
    } finally {
      setLoading(false);
    }
  }

return (
  <div className="min-h-screen bg-background text-ink flex items-center justify-center px-6 relative overflow-hidden">

    {/* Decorative leaves */}

    <div className="absolute bottom-0 left-0 w-36 opacity-20 pointer-events-none">
      <svg viewBox="0 0 100 100" fill="none" className="stroke-primary">
        <path
          d="M10,90 Q40,40 20,10 Q60,60 90,30"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <div className="absolute bottom-0 right-0 w-36 opacity-20 pointer-events-none">
      <svg viewBox="0 0 100 100" fill="none" className="stroke-primary">
        <path
          d="M90,90 Q60,40 80,10 Q40,60 10,30"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <form
      onSubmit={handleSubmit}
      className="
        w-full
        max-w-md
        bg-card
        border
        border-line
        rounded-xl
        shadow-xl
        p-8
      "
    >

      {/* EIDOLENS Logo */}

      <div className="flex justify-center mb-6">

        <div className="h-12 w-12 rounded-full border-2 border-ink flex items-center justify-center">

          <div className="h-7 w-7 rounded-full border border-ink flex items-center justify-center">

            <div className="h-2 w-2 rounded-full bg-ink" />

          </div>

        </div>

      </div>

      <h1 className="text-3xl font-bold text-center">
        Forgot Password
      </h1>

      <p className="text-center text-muted mt-3 leading-relaxed">
        Enter the email associated with your account.
        <br />
        We'll send you a verification code.
      </p>

      <div className="mt-8">

        <label className="block text-sm font-medium mb-2">
          Email Address
        </label>

        <input
          type="email"
          required
          value={email}
onChange={(e) => {
  setEmail(e.target.value);

  if (errors.email) {
    setErrors({ email: "" });
  }

  if (error) setError("");
}}
          placeholder="you@example.com"
          className="
            w-full
            bg-background
            border
            border-line
            rounded-xl
            p-4
            outline-none
            transition
            focus:border-primary
          "
        />

      </div>
{errors.email && (
  <p className="text-xs text-danger mt-1">
    {errors.email}
  </p>
)}
      {error && (
        <div
          className="
            mt-5
            rounded-xl
            border
            border-red-300
            bg-red-100
            dark:bg-red-900/20
            px-4
            py-3
            text-sm
            text-red-600
          "
        >
          {error}
        </div>
      )}

      <button
        disabled={loading}
        className="
          mt-8
          w-full
          btn-primary
          rounded-xl
          py-3
          font-semibold
          transition
        "
      >
        {loading
          ? "Sending..."
          : "Send Verification Code"}
      </button>

    </form>

  </div>
);

}