import { motion } from "motion/react";
import { Search, Bell, TrendingUp, MapPin, Clock, DollarSign, Star, Users, Moon, Sun } from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { useTheme } from "../context/ThemeContext";

export function DashboardPage() {
  const { theme, toggleTheme } = useTheme();
  
  const stats = [
    { label: "Active Gigs", value: "24", icon: TrendingUp, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
    { label: "Applications", value: "156", icon: Users, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
    { label: "In Progress", value: "8", icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/20" },
    { label: "Completed", value: "42", icon: Star, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/20" },
  ];

  const recentGigs = [
    {
      id: 1,
      title: "Mobile App Developer",
      company: "TechStart Liberia",
      location: "Monrovia",
      salary: "$800 - $1,200",
      type: "Contract",
      posted: "2 hours ago",
      applicants: 12,
      urgent: true,
    },
    {
      id: 2,
      title: "Graphic Designer",
      company: "Creative Agency LR",
      location: "Sinkor, Monrovia",
      salary: "$500 - $700",
      type: "Part-time",
      posted: "5 hours ago",
      applicants: 8,
      urgent: false,
    },
    {
      id: 3,
      title: "Content Writer",
      company: "Media House 231",
      location: "Remote",
      salary: "$400 - $600",
      type: "Freelance",
      posted: "1 day ago",
      applicants: 24,
      urgent: false,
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
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">GigLink</span>
              <span className="text-xs text-neutral-400 hidden md:block">Welcome back, Professional</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 md:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="size-5 md:size-6 text-amber-500" />
              ) : (
                <Moon className="size-5 md:size-6 text-neutral-600" />
              )}
            </motion.button>
            <button className="relative p-2 md:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors">
              <Bell className="size-5 md:size-6 text-neutral-900 dark:text-white" />
              <span className="absolute top-1 right-1 md:top-2 md:right-2 size-2 bg-rose-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Star Bank Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="size-5 md:size-6 fill-white" />
                <p className="text-amber-100 text-xs md:text-sm">Your Star Bank™ Rating</p>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">4.8 / 5.0</h2>
              <p className="text-amber-100 text-sm md:text-base">486 Total Stars · 42 Jobs Completed</p>
            </div>
            <div className="size-16 md:size-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Star className="size-8 md:size-10 fill-white" />
            </div>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="relative"
        >
          <Search className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 size-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search for gigs, skills, or companies..."
            className="w-full pl-12 md:pl-14 pr-4 md:pr-6 py-4 md:py-5 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-sm md:text-base placeholder:text-neutral-400"
          />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl p-4 md:p-6 cursor-pointer"
              >
                <div className={`inline-flex ${stat.bg} p-2 md:p-3 rounded-lg md:rounded-xl mb-2 md:mb-3`}>
                  <Icon className={`size-5 md:size-6 ${stat.color}`} />
                </div>
                <p className="text-2xl md:text-3xl font-bold mb-1 text-neutral-900 dark:text-white">{stat.value}</p>
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Recent Gigs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white">Recent Gigs</h2>
            <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium text-sm md:text-base">
              View All
            </button>
          </div>

          <div className="space-y-3 md:space-y-4">
            {recentGigs.map((gig, index) => (
              <motion.div
                key={gig.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl p-4 md:p-6 cursor-pointer hover:border-emerald-500 dark:hover:border-emerald-400 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white">{gig.title}</h3>
                      {gig.urgent && (
                        <span className="px-2 md:px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-[10px] md:text-xs font-medium rounded-full">
                          URGENT
                        </span>
                      )}
                    </div>
                    <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-3">{gig.company}</p>
                    
                    <div className="flex flex-wrap gap-3 md:gap-4 text-xs md:text-sm text-neutral-500 dark:text-neutral-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="size-3 md:size-4" />
                        <span>{gig.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="size-3 md:size-4" />
                        <span>{gig.salary}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="size-3 md:size-4" />
                        <span>{gig.posted}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex md:flex-col items-center md:items-end gap-2">
                    <span className="inline-block px-2 md:px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] md:text-xs font-medium rounded-full">
                      {gig.type}
                    </span>
                    <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">{gig.applicants} applicants</p>
                  </div>
                </div>

                <div className="flex gap-2 md:gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2.5 md:py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg md:rounded-xl font-medium text-sm md:text-base"
                  >
                    Apply Now
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 md:px-4 py-2.5 md:py-3 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg md:rounded-xl hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors"
                  >
                    <svg className="size-4 md:size-5 text-neutral-900 dark:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white"
        >
          <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">Ready to post a gig?</h3>
          <p className="text-emerald-100 mb-4 md:mb-6 text-sm md:text-base">
            Connect with verified professionals across Liberia in minutes.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 md:px-8 py-3 md:py-4 bg-white text-emerald-600 rounded-xl md:rounded-2xl font-bold text-sm md:text-base"
          >
            Post New Gig
          </motion.button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}