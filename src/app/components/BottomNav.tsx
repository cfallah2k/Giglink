import { useNavigate, useLocation } from "react-router";
import { Home, Briefcase, MessageCircle, Wallet, ClipboardList, User } from "lucide-react";
import { motion } from "motion/react";

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", icon: Home, label: "HOME" },
    { path: "/jobs", icon: Briefcase, label: "JOBS" },
    { path: "/messages", icon: MessageCircle, label: "MESSAGES" },
    { path: "/wallet", icon: Wallet, label: "WALLET" },
    { path: "/profile/settings", icon: User, label: "PROFILE" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 px-4 py-3 md:px-8 z-50"
    >
      <div className="max-w-2xl mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <motion.button
              key={item.path}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                active ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300"
              }`}
            >
              <Icon className={`size-6 ${active ? "fill-emerald-600 dark:fill-emerald-400" : ""}`} />
              <span className={`text-[10px] md:text-xs ${active ? "font-medium" : ""}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
        
        {/* My Gigs Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/my-gigs")}
          className="flex flex-col items-center gap-1"
        >
          <div className={`size-12 md:size-14 ${
            isActive("/my-gigs") ? "bg-emerald-600 dark:bg-emerald-500" : "bg-black dark:bg-white"
          } rounded-full flex items-center justify-center -mt-6 shadow-lg transition-colors`}>
            <ClipboardList className={`size-6 md:size-7 ${
              isActive("/my-gigs") ? "text-white" : "text-white dark:text-black"
            }`} />
          </div>
          <span className={`text-[10px] md:text-xs ${
            isActive("/my-gigs") ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-neutral-400 dark:text-neutral-500"
          }`}>
            MY GIGS
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}