import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { User, Briefcase, ArrowRight } from "lucide-react";

export function OnboardingPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<"hire" | "work" | null>(null);

  const roles = [
    {
      id: "hire" as const,
      icon: User,
      title: "I want to Hire",
      description: "As a Job Giver, you can post gigs, review applications from verified professionals, and manage projects.",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      iconBg: "bg-emerald-100 dark:bg-emerald-800/30",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      borderColor: "border-emerald-200 dark:border-emerald-700",
    },
    {
      id: "work" as const,
      icon: Briefcase,
      title: "I want to Work",
      description: "As a Job Finder, you can browse available gigs, apply with your skills, and earn money securely through our Star Bank system.",
      bgColor: "bg-rose-50 dark:bg-rose-900/20",
      iconBg: "bg-rose-100 dark:bg-rose-800/30",
      iconColor: "text-rose-600 dark:text-rose-400",
      borderColor: "border-rose-200 dark:border-rose-700",
    },
  ];

  const handleSelect = (roleId: "hire" | "work") => {
    setSelectedRole(roleId);
    setTimeout(() => {
      navigate("/profile");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
            <span className="text-white dark:text-black text-lg md:text-xl">G</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white">GigLink</span>
        </div>
      </motion.header>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-4 md:px-6 py-8 md:py-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-neutral-900 dark:text-white">
          How will you use GigLink?
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 text-center mb-8 md:mb-12">
          Choose the role that best describes your needs.
        </p>

        {/* Role Cards */}
        <div className="space-y-4 max-w-lg mx-auto">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            
            return (
              <motion.button
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(role.id)}
                className={`w-full text-left p-8 rounded-3xl border-2 transition-all ${
                  isSelected
                    ? `${role.bgColor} ${role.borderColor} shadow-lg`
                    : "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600"
                }`}
              >
                <motion.div
                  animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                  className={`inline-flex ${role.iconBg} p-5 rounded-2xl mb-6`}
                >
                  <Icon className={`size-8 ${role.iconColor}`} />
                </motion.div>
                
                <h3 className="text-2xl font-bold mb-3 text-neutral-900 dark:text-white">{role.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">{role.description}</p>

                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium"
                  >
                    <span className="text-sm tracking-wider uppercase">
                      Select {role.id === "work" ? "Job Finder" : "Job Giver"}
                    </span>
                    <ArrowRight className="size-4" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom Navigation Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-6 py-4"
      >
        <div className="max-w-lg mx-auto flex items-center justify-around">
          <div className="flex flex-col items-center gap-1 text-neutral-400">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="3" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="14" y="3" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="14" y="14" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="14" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-xs">DASHBOARD</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-neutral-400">
            <Briefcase className="size-6" />
            <span className="text-xs">JOBS</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-neutral-400">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-xs">MESSAGES</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-neutral-400">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="2" y1="10" x2="22" y2="10" strokeWidth="2"/>
            </svg>
            <span className="text-xs">WALLET</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-neutral-400">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs">MY GIGS</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}