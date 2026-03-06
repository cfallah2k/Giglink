import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Phone, Mail } from "lucide-react";

type SignupMethod = "phone" | "email";

export function LoginPage() {
  const navigate = useNavigate();
  const [signupMethod, setSignupMethod] = useState<SignupMethod>("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = async () => {
    if (signupMethod === "phone" && !phoneNumber) return;
    if (signupMethod === "email" && !email) return;

    setIsLoading(true);

    // Simulate API call to send OTP
    try {
      // In real implementation, this would call your backend to send OTP
      const contactInfo = signupMethod === "phone" ? phoneNumber : email;
      console.log(`Sending OTP to ${signupMethod}:`, contactInfo);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to verification with the contact info
      navigate("/verify", { 
        state: { 
          method: signupMethod, 
          contact: contactInfo 
        } 
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
    } finally {
      setIsLoading(false);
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
          <div className="size-12 md:size-16 bg-black dark:bg-white rounded-2xl md:rounded-3xl flex items-center justify-center">
            <span className="text-white dark:text-black text-xl md:text-2xl font-bold">G</span>
          </div>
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
              Welcome to GigLink
            </h1>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400">
              Sign up or log in to get started
            </p>
          </div>

          {/* Method Toggle */}
          <div className="flex gap-3 mb-6 md:mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSignupMethod("phone")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 md:py-4 rounded-xl md:rounded-2xl font-medium transition-all text-sm md:text-base ${
                signupMethod === "phone"
                  ? "bg-black dark:bg-white text-white dark:text-black"
                  : "bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-2 border-neutral-200 dark:border-neutral-700"
              }`}
            >
              <Phone className="size-4 md:size-5" />
              <span>Phone</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSignupMethod("email")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 md:py-4 rounded-xl md:rounded-2xl font-medium transition-all text-sm md:text-base ${
                signupMethod === "email"
                  ? "bg-black dark:bg-white text-white dark:text-black"
                  : "bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-2 border-neutral-200 dark:border-neutral-700"
              }`}
            >
              <Mail className="size-4 md:size-5" />
              <span>Email</span>
            </motion.button>
          </div>

          {/* Input Fields */}
          <div className="space-y-4 md:space-y-6">
            {signupMethod === "phone" ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                key="phone-input"
              >
                <label className="text-sm md:text-base font-medium mb-2 block text-neutral-900 dark:text-white">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 size-5 text-neutral-400" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+231 77 000 0000"
                    className="w-full pl-12 md:pl-14 pr-4 md:pr-6 py-4 md:py-5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-neutral-900 dark:text-white text-sm md:text-base"
                  />
                </div>
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                  We'll send you a verification code via SMS
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key="email-input"
              >
                <label className="text-sm md:text-base font-medium mb-2 block text-neutral-900 dark:text-white">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 size-5 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-12 md:pl-14 pr-4 md:pr-6 py-4 md:py-5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-neutral-900 dark:text-white text-sm md:text-base"
                  />
                </div>
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                  We'll send you a verification code via email
                </p>
              </motion.div>
            )}

            {/* Continue Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              disabled={isLoading || (signupMethod === "phone" ? !phoneNumber : !email)}
              className="w-full py-4 md:py-5 bg-black dark:bg-white text-white dark:text-black rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
            >
              {isLoading ? (
                <div className="size-5 md:size-6 border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="size-5 md:size-6" />
                </>
              )}
            </motion.button>
          </div>

          {/* Terms */}
          <p className="text-xs md:text-sm text-center text-neutral-500 dark:text-neutral-400 mt-6 md:mt-8">
            By continuing, you agree to GigLink's{" "}
            <a href="#" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              Privacy Policy
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
