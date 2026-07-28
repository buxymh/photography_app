import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { verifyEmail, resendVerificationCode } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function VerifyEmail() {
  //const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
const { completeLogin } = useAuth();
const navigate = useNavigate();
const [resending, setResending] = useState(false);
const [countdown, setCountdown] = useState(0);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
console.log("Email:", email);
console.log("Code:", code);
    try {
      const response = await verifyEmail(email, code);

      console.log(response.data);

localStorage.setItem("token", response.data.token);
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);
completeLogin(
  response.data.token,
  response.data.user
);

navigate("/explore", {
  replace: true,
});
    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Verification failed."
      );
    } finally {
      setLoading(false);
    }
  }

async function handleResend() {
  setResending(true);
  setError("");

  try {
    await resendVerificationCode(email);

    setCountdown(60);

    const timer = setInterval(() => {
      setCountdown((value) => {
        if (value <= 1) {
          clearInterval(timer);
          return 0;
        }
toast.success("A new verification code has been sent.");
        return value - 1;
      });
    }, 1000);
  } catch (err) {
    setError(
      err.response?.data?.error ||
      "Unable to resend code."
    );
    toast.error(
  err.response?.data?.error ||
  "Unable to resend verification code."
);
  } finally {
    setResending(false);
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
        rounded-3xl
        shadow-xl
        p-8
      "
    >

      {/* Logo */}

      <div className="flex justify-center mb-6">

        <div className="h-12 w-12 rounded-full border-2 border-ink flex items-center justify-center">

          <div className="h-7 w-7 rounded-full border border-ink flex items-center justify-center">

            <div className="h-2 w-2 rounded-full bg-ink" />

          </div>

        </div>

      </div>

      <h1 className="text-3xl font-bold text-center">
        Verify your email
      </h1>

      <p className="text-center text-muted mt-3 leading-relaxed">

        We've sent a verification code to

        <br />

        <span className="font-semibold text-ink">
          {email}
        </span>

      </p>

      <div className="mt-8">

        <label className="block text-sm font-medium mb-2">
          Verification Code
        </label>

        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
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

      {error && (
        <div className="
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
        ">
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
        {loading ? "Verifying..." : "Verify Email"}
      </button>

<div className="mt-6 text-center">

  <p className="text-sm text-muted">
    Didn't receive the code?
  </p>

  <button
    type="button"
    onClick={handleResend}
    disabled={resending || countdown > 0}
    className="
      mt-2
      text-primary
      font-medium
      hover:underline
      disabled:text-muted
      disabled:no-underline
    "
  >
    {countdown > 0
      ? `Resend in ${countdown}s`
      : resending
      ? "Sending..."
      : "Resend Code"}
  </button>

</div>

    </form>

  </div>
);

}