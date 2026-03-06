import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Shield, Lock, Eye, EyeOff, Smartphone, Key, AlertCircle, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";

export function PrivacySecurityPage() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    twoFactorAuth: false,
    biometricAuth: true,
    shareProfile: true,
    showOnlineStatus: false,
    shareLocation: true,
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const securityOptions = [
    {
      icon: Key,
      title: "Two-Factor Authentication",
      description: "Add an extra layer of security to your account",
      key: "twoFactorAuth",
      toggle: true,
    },
    {
      icon: Smartphone,
      title: "Biometric Authentication",
      description: "Use fingerprint or face ID to login",
      key: "biometricAuth",
      toggle: true,
    },
  ];

  const privacyOptions = [
    {
      icon: Eye,
      title: "Profile Visibility",
      description: "Allow others to view your profile",
      key: "shareProfile",
      toggle: true,
    },
    {
      icon: Lock,
      title: "Online Status",
      description: "Show when you're active on GigLink",
      key: "showOnlineStatus",
      toggle: true,
    },
    {
      icon: Shield,
      title: "Location Sharing",
      description: "Share your city with potential employers",
      key: "shareLocation",
      toggle: true,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4 sticky top-0 z-10"
      >
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
          >
            <ArrowLeft className="size-5 md:size-6 text-neutral-900 dark:text-white" />
          </button>
          <div>
            <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">
              Privacy & Security
            </span>
            <span className="text-xs text-neutral-400">Manage your account protection</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Security Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white"
        >
          <div className="flex items-start gap-4">
            <div className="size-12 md:size-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center flex-shrink-0">
              <Shield className="size-6 md:size-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Your Account is Protected</h2>
              <p className="text-emerald-100 text-sm md:text-base mb-4">
                ID verified · 2 security features enabled
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/20 rounded-full">
                  <div className="h-full w-4/5 bg-white rounded-full"></div>
                </div>
                <span className="text-sm font-medium">80%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Security Settings
          </h2>
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
            {securityOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div key={option.key} className="p-4 md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl flex-shrink-0">
                      <Icon className="size-5 md:size-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-neutral-900 dark:text-white mb-1 text-sm md:text-base">
                        {option.title}
                      </h3>
                      <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">
                        {option.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, [option.key]: !settings[option.key as keyof typeof settings] })}
                      className={`relative w-12 md:w-14 h-6 md:h-7 rounded-full transition-colors flex-shrink-0 ${
                        settings[option.key as keyof typeof settings]
                          ? "bg-emerald-500"
                          : "bg-neutral-300 dark:bg-neutral-600"
                      }`}
                    >
                      <div
                        className={`absolute top-1 size-4 md:size-5 bg-white rounded-full transition-transform ${
                          settings[option.key as keyof typeof settings] ? "translate-x-7 md:translate-x-8" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Change Password */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Change Password
          </h2>
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 md:p-8 space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block text-neutral-900 dark:text-white">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  placeholder="Enter current password"
                  className="w-full px-4 py-3 md:py-4 bg-neutral-50 dark:bg-neutral-700 border-2 border-neutral-200 dark:border-neutral-600 rounded-xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-neutral-900 dark:text-white pr-12"
                />
                <button
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="size-5 text-neutral-400" />
                  ) : (
                    <Eye className="size-5 text-neutral-400" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block text-neutral-900 dark:text-white">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  className="w-full px-4 py-3 md:py-4 bg-neutral-50 dark:bg-neutral-700 border-2 border-neutral-200 dark:border-neutral-600 rounded-xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-neutral-900 dark:text-white pr-12"
                />
                <button
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showNewPassword ? (
                    <EyeOff className="size-5 text-neutral-400" />
                  ) : (
                    <Eye className="size-5 text-neutral-400" />
                  )}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 md:py-4 bg-black dark:bg-white text-white dark:text-black rounded-xl font-bold"
            >
              Update Password
            </motion.button>
          </div>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Privacy Settings
          </h2>
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
            {privacyOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div key={option.key} className="p-4 md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl flex-shrink-0">
                      <Icon className="size-5 md:size-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-neutral-900 dark:text-white mb-1 text-sm md:text-base">
                        {option.title}
                      </h3>
                      <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">
                        {option.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, [option.key]: !settings[option.key as keyof typeof settings] })}
                      className={`relative w-12 md:w-14 h-6 md:h-7 rounded-full transition-colors flex-shrink-0 ${
                        settings[option.key as keyof typeof settings]
                          ? "bg-emerald-500"
                          : "bg-neutral-300 dark:bg-neutral-600"
                      }`}
                    >
                      <div
                        className={`absolute top-1 size-4 md:size-5 bg-white rounded-full transition-transform ${
                          settings[option.key as keyof typeof settings] ? "translate-x-7 md:translate-x-8" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Data & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Data & Privacy
          </h2>
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
            <button className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-xl">
                  <AlertCircle className="size-5 md:size-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-neutral-900 dark:text-white text-sm md:text-base">
                    Download Your Data
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Get a copy of your information
                  </p>
                </div>
              </div>
              <ChevronRight className="size-5 text-neutral-400" />
            </button>

            <button className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-rose-50 dark:bg-rose-900/20 p-3 rounded-xl">
                  <Shield className="size-5 md:size-6 text-rose-600 dark:text-rose-400" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-neutral-900 dark:text-white text-sm md:text-base">
                    Delete Account
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Permanently remove your account
                  </p>
                </div>
              </div>
              <ChevronRight className="size-5 text-neutral-400" />
            </button>
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-2xl p-4 md:p-6"
        >
          <div className="flex gap-3">
            <Shield className="size-5 md:size-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-1 text-sm md:text-base">
                Your Privacy Matters
              </h3>
              <p className="text-sm md:text-base text-blue-800 dark:text-blue-200">
                We use industry-standard encryption to protect your data. Your information is never shared without your consent.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
