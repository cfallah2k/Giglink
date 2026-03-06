import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle } from "lucide-react";

export function VerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { method, contact } = location.state || { method: "phone", contact: "" };
  
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits are entered
    if (newOtp.every((digit) => digit !== "") && index === 5) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code: string) => {
    setIsVerifying(true);
    setError("");

    try {
      // In real implementation, verify OTP with backend
      console.log("Verifying OTP:", code, "for", method, contact);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, accept any 6-digit code
      // In production, backend would validate the actual OTP sent
      if (code.length === 6) {
        navigate("/id-verification", { state: { method, contact } });
      } else {
        setError("Invalid verification code");
      }
    } catch (err) {
      setError("Verification failed. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    
    setCanResend(false);
    setCountdown(60);
    setOtp(["", "", "", "", "", ""]);
    setError("");
    
    try {
      // Call backend to resend OTP
      console.log("Resending OTP to:", method, contact);
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (err) {
      setError("Failed to resend code. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 md:px-6 py-6"
      >
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
          >
            <ArrowLeft className="size-6 text-neutral-900 dark:text-white" />
          </button>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-neutral-900 dark:text-white">
              Verify Your {method === "phone" ? "Phone" : "Email"}
            </h1>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400">
              We sent a 6-digit code to{" "}
              <span className="font-medium text-neutral-900 dark:text-white">
                {contact}
              </span>
            </p>
          </div>

          {/* OTP Input */}
          <div className="flex justify-between gap-2 md:gap-3 mb-6 md:mb-8">
            {otp.map((digit, index) => (
              <motion.input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className={`w-full aspect-square text-center text-2xl md:text-3xl font-bold bg-white dark:bg-neutral-800 border-2 rounded-xl md:rounded-2xl outline-none transition-all ${
                  error
                    ? "border-rose-500"
                    : digit
                    ? "border-emerald-500 dark:border-emerald-400"
                    : "border-neutral-200 dark:border-neutral-700 focus:border-emerald-500 dark:focus:border-emerald-400"
                } text-neutral-900 dark:text-white`}
              />
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-200 dark:border-rose-800 rounded-xl text-rose-600 dark:text-rose-400 text-sm md:text-base"
            >
              {error}
            </motion.div>
          )}

          {/* Resend Code */}
          <div className="text-center mb-8">
            {canResend ? (
              <button
                onClick={handleResend}
                className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium text-sm md:text-base"
              >
                Resend Code
              </button>
            ) : (
              <p className="text-neutral-500 dark:text-neutral-400 text-sm md:text-base">
                Resend code in {countdown}s
              </p>
            )}
          </div>

          {/* Verify Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleVerify(otp.join(""))}
            disabled={isVerifying || otp.some((digit) => digit === "")}
            className="w-full py-4 md:py-5 bg-black dark:bg-white text-white dark:text-black rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
          >
            {isVerifying ? (
              <div className="size-5 md:size-6 border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <span>Verify</span>
                <CheckCircle className="size-5 md:size-6" />
              </>
            )}
          </motion.button>

          {/* Help Text */}
          <p className="text-xs md:text-sm text-center text-neutral-500 dark:text-neutral-400 mt-6 md:mt-8">
            Didn't receive the code? Check your spam folder or{" "}
            <button
              onClick={() => navigate(-1)}
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              try a different {method === "phone" ? "number" : "email"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
