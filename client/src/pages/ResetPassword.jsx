import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { resetPassword } from "../api/auth.api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
const [errors, setErrors] = useState({
  code: "",
  password: "",
  confirmPassword: "",
});

function validateForm() {
  const newErrors = {};

  if (!/^\d{6}$/.test(code.trim())) {
    newErrors.code = "Verification code must contain exactly 6 digits.";
  }

  if (password.length < 8) {
    newErrors.password =
      "Password must be at least 8 characters long.";
  }

  if (password !== confirmPassword) {
    newErrors.confirmPassword =
      "Passwords do not match.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
}

  async function handleSubmit(e) {
    e.preventDefault();
setLoading(true);
setError("");

if (!validateForm()) {
  setLoading(false);
  return;
}

    try {
      await resetPassword(email, code, password);

      alert("Password updated successfully.");

      navigate("/login", {
        replace: true,
      });

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Password reset failed."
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
        Reset Password
      </h1>

      <p className="text-center text-muted mt-3 leading-relaxed">
        Enter the verification code sent to
        <br />
        <span className="font-semibold text-ink">
          {email}
        </span>
      </p>

      {/* Verification Code */}

      <div className="mt-8">

        <label className="block text-sm font-medium mb-2">
          Verification Code
        </label>

        <input
          type="text"
          value={code}
onChange={(e) => {
  const value = e.target.value.replace(/\D/g, "");
  setCode(value);

  if (errors.code) {
    setErrors((prev) => ({
      ...prev,
      code: "",
    }));
  }
}}
          placeholder="123456"
          maxLength={6}
          className="
            w-full
            text-center
            tracking-[0.4em]
            text-xl
            font-semibold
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
{errors.code && (
  <p className="mt-1 text-xs text-danger">
    {errors.code}
  </p>
)}

      {/* New Password */}

      <div className="mt-5">

        <label className="block text-sm font-medium mb-2">
          New Password
        </label>

        <input
          type="password"
          value={password}
onChange={(e) => {
  setPassword(e.target.value);

  if (errors.password) {
    setErrors((prev) => ({
      ...prev,
      password: "",
    }));
  }

  if (errors.confirmPassword && confirmPassword === e.target.value) {
    setErrors((prev) => ({
      ...prev,
      confirmPassword: "",
    }));
  }
}}
          placeholder="Enter your new password"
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
{errors.password && (
  <p className="mt-1 text-xs text-danger">
    {errors.password}
  </p>
)}
      {/* Confirm Password */}

      <div className="mt-5">

        <label className="block text-sm font-medium mb-2">
          Confirm Password
        </label>

        <input
          type="password"
          value={confirmPassword}
onChange={(e) => {
  setConfirmPassword(e.target.value);

  if (errors.confirmPassword) {
    setErrors((prev) => ({
      ...prev,
      confirmPassword: "",
    }));
  }
}}
          placeholder="Confirm your password"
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
{errors.confirmPassword && (
  <p className="mt-1 text-xs text-danger">
    {errors.confirmPassword}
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
          ? "Updating..."
          : "Reset Password"}
      </button>

    </form>

  </div>
);

}