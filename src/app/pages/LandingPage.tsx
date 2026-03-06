import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Briefcase, ShieldCheck, Wallet } from "lucide-react";

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Briefcase,
      title: "Local Precision",
      description: "Hyper-local gig matching across Monrovia and all 15 counties.",
      bgColor: "bg-emerald-950 dark:bg-emerald-900",
      iconBg: "bg-emerald-900/50 dark:bg-emerald-800/50",
      iconColor: "text-emerald-400 dark:text-emerald-300",
    },
    {
      icon: ShieldCheck,
      title: "Verified Trust",
      description: "Every professional is vetted via National ID for absolute security.",
      bgColor: "bg-rose-950 dark:bg-rose-900",
      iconBg: "bg-rose-900/50 dark:bg-rose-800/50",
      iconColor: "text-rose-400 dark:text-rose-300",
    },
    {
      icon: Wallet,
      title: "Star Bank",
      description: "Secure escrow payments and reputation tracking you can bank on.",
      bgColor: "bg-amber-950 dark:bg-amber-900",
      iconBg: "bg-amber-900/50 dark:bg-amber-800/50",
      iconColor: "text-amber-400 dark:text-amber-300",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="px-4 py-4 md:px-8 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
            <span className="text-white dark:text-black text-2xl">G</span>
          </div>
          <span className="text-2xl font-bold text-neutral-900 dark:text-white">GigLink</span>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/login")}
            className="px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors text-neutral-900 dark:text-white"
          >
            Login
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/login")}
            className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full transition-all"
          >
            Join Now
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-2">
            <div className="size-2 bg-emerald-600 dark:bg-emerald-400 rounded-full" />
            <p className="text-neutral-400 dark:text-neutral-500 text-sm tracking-wider uppercase">
              Liberia's Professional Network
            </p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 dark:text-white">
            WORK{" "}
            <span className="text-emerald-600 dark:text-emerald-400 italic">DIFFERENT.</span>
          </h1>

          <p className="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl leading-relaxed">
            Empowering Liberia's workforce through a sophisticated, verified, and
            secure gig economy platform.
          </p>

          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 10px 40px rgba(0,0,0,0.15)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/login")}
            className="group mt-8 w-full md:w-auto px-8 py-5 bg-black dark:bg-white text-white dark:text-black rounded-3xl flex items-center justify-center gap-2 transition-all"
          >
            <span className="text-lg">Get Started</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 py-8 space-y-4 max-w-2xl">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${feature.bgColor} text-white rounded-3xl p-8 md:p-10 cursor-pointer transition-all`}
            >
              <div className={`inline-flex ${feature.iconBg} p-4 rounded-2xl mb-6`}>
                <Icon className={`size-8 ${feature.iconColor}`} />
              </div>
              <h3 className="text-3xl font-bold mb-3">{feature.title}</h3>
              <p className="text-neutral-300 dark:text-neutral-200 text-lg">{feature.description}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 py-12 mt-16 border-t border-neutral-200 dark:border-neutral-700">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="max-w-2xl space-y-8"
        >
          <div className="flex items-center gap-3">
            <div className="size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-2xl">G</span>
            </div>
            <span className="text-2xl font-bold text-neutral-900 dark:text-white">GigLink</span>
          </div>
          
          <p className="text-neutral-400 dark:text-neutral-500 text-sm">
            © 2026 GIGLINK LIBERIA. BUILT FOR THE FUTURE OF WORK.
          </p>

          <div className="flex gap-6">
            <button className="text-neutral-400 dark:text-neutral-500 hover:text-black dark:hover:text-white transition-colors text-sm">
              PRIVACY
            </button>
            <button className="text-neutral-400 dark:text-neutral-500 hover:text-black dark:hover:text-white transition-colors text-sm">
              TERMS
            </button>
            <button className="text-neutral-400 dark:text-neutral-500 hover:text-black dark:hover:text-white transition-colors text-sm">
              SUPPORT
            </button>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}