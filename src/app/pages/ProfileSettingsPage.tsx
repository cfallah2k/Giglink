import { motion } from "motion/react";
import { 
  User, Settings, Bell, Shield, CreditCard, Star, 
  HelpCircle, LogOut, ChevronRight, Moon, Sun, Mail, 
  Phone, MapPin, Briefcase, Calendar
} from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router";

export function ProfileSettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const profileData = {
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+231 77 000 0000",
    location: "Monrovia, Liberia",
    memberSince: "January 2024",
    jobsCompleted: 42,
    starRating: 4.8,
    totalStars: 486,
  };

  const menuSections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Edit Profile", path: "/profile" },
        { icon: Star, label: "Star Bank Ratings", path: "/wallet", badge: "4.8" },
        { icon: Briefcase, label: "My Gigs", path: "/my-gigs" },
        { icon: CreditCard, label: "Payment Methods", path: "/wallet" },
      ],
    },
    {
      title: "Preferences",
      items: [
        { icon: Bell, label: "Notifications", path: "/notifications" },
        { 
          icon: theme === "dark" ? Sun : Moon, 
          label: "Dark Mode", 
          action: toggleTheme,
          toggle: true,
          value: theme === "dark"
        },
      ],
    },
    {
      title: "Security",
      items: [
        { icon: Shield, label: "Privacy & Security", path: "/privacy-security" },
        { icon: User, label: "ID Verification", badge: "Verified", path: "/id-verification-status" },
      ],
    },
    {
      title: "Support",
      items: [
        { icon: HelpCircle, label: "Help Center", path: "/help-center" },
        { icon: Mail, label: "Contact Support", path: "/help-center" },
        { icon: Settings, label: "About GigLink", path: "/about" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">
                Profile & Settings
              </span>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-6 md:p-8 text-white mb-6 md:mb-8"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="size-16 md:size-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-bold flex-shrink-0">
              {profileData.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-1">{profileData.name}</h2>
              <div className="flex items-center gap-2 text-emerald-100 text-sm md:text-base mb-2">
                <Calendar className="size-4" />
                <span>Member since {profileData.memberSince}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-100 text-sm md:text-base">
                <MapPin className="size-4" />
                <span>{profileData.location}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
            <div>
              <p className="text-emerald-200 text-xs mb-1">Star Rating</p>
              <div className="flex items-center gap-1">
                <Star className="size-4 md:size-5 fill-white" />
                <p className="text-xl md:text-2xl font-bold">{profileData.starRating}</p>
              </div>
            </div>
            <div>
              <p className="text-emerald-200 text-xs mb-1">Total Stars</p>
              <p className="text-xl md:text-2xl font-bold">{profileData.totalStars}</p>
            </div>
            <div>
              <p className="text-emerald-200 text-xs mb-1">Jobs Done</p>
              <p className="text-xl md:text-2xl font-bold">{profileData.jobsCompleted}</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-neutral-800 rounded-2xl md:rounded-3xl p-5 md:p-6 mb-6 md:mb-8"
        >
          <h3 className="font-bold text-lg md:text-xl mb-4 text-neutral-900 dark:text-white">
            Contact Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-10 md:size-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="size-5 md:size-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">Email</p>
                <p className="font-medium text-sm md:text-base text-neutral-900 dark:text-white truncate">
                  {profileData.email}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 md:size-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="size-5 md:size-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">Phone</p>
                <p className="font-medium text-sm md:text-base text-neutral-900 dark:text-white">
                  {profileData.phone}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + sectionIndex * 0.1 }}
            className="mb-6 md:mb-8"
          >
            <h3 className="font-bold text-base md:text-lg mb-3 px-2 text-neutral-900 dark:text-white">
              {section.title}
            </h3>
            <div className="bg-white dark:bg-neutral-800 rounded-2xl md:rounded-3xl overflow-hidden">
              {section.items.map((item, index) => {
                const Icon = item.icon;
                const isLast = index === section.items.length - 1;

                if (item.toggle) {
                  return (
                    <motion.button
                      key={item.label}
                      whileTap={{ scale: 0.98 }}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between p-4 md:p-5 hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors ${
                        !isLast ? "border-b border-neutral-200 dark:border-neutral-700" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="size-5 md:size-6 text-neutral-600 dark:text-neutral-400" />
                        <span className="font-medium text-sm md:text-base text-neutral-900 dark:text-white">
                          {item.label}
                        </span>
                      </div>
                      <div
                        className={`w-12 md:w-14 h-6 md:h-7 rounded-full transition-colors ${
                          item.value ? "bg-emerald-600" : "bg-neutral-300 dark:bg-neutral-600"
                        }`}
                      >
                        <motion.div
                          animate={{ x: item.value ? 24 : 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          className="size-6 md:size-7 bg-white rounded-full shadow-lg"
                        />
                      </div>
                    </motion.button>
                  );
                }

                return (
                  <motion.button
                    key={item.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (item.path) {
                        navigate(item.path);
                      }
                    }}
                    className={`w-full flex items-center justify-between p-4 md:p-5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-700/50 ${
                      !isLast ? "border-b border-neutral-200 dark:border-neutral-700" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="size-5 md:size-6 text-neutral-600 dark:text-neutral-400" />
                      <span className="font-medium text-sm md:text-base text-neutral-900 dark:text-white">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                          item.badge === "Verified"
                            ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400"
                        }`}>
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="size-5 text-neutral-400" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/")}
          className="w-full bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 rounded-2xl md:rounded-3xl p-4 md:p-5 font-bold flex items-center justify-center gap-2 text-sm md:text-base"
        >
          <LogOut className="size-5 md:size-6" />
          <span>Log Out</span>
        </motion.button>

        {/* Version */}
        <p className="text-center text-xs md:text-sm text-neutral-400 mt-6">
          GigLink v1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  );
}