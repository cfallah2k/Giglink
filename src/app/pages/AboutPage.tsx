import { motion } from "motion/react";
import { ArrowLeft, Star, Users, Shield, TrendingUp, Heart, MapPin, Award, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";

export function AboutPage() {
  const navigate = useNavigate();

  const stats = [
    { label: "Active Users", value: "10,000+", icon: Users, color: "emerald" },
    { label: "Jobs Completed", value: "50,000+", icon: Award, color: "blue" },
    { label: "Cities Covered", value: "15", icon: MapPin, color: "purple" },
    { label: "Average Rating", value: "4.8", icon: Star, color: "amber" },
  ];

  const features = [
    {
      icon: Shield,
      title: "Verified Trust",
      description: "Every user is verified with National ID or Passport for maximum security and trust.",
    },
    {
      icon: Star,
      title: "Star Bank System",
      description: "Our unique rating system helps build reputation and trust in the gig economy.",
    },
    {
      icon: TrendingUp,
      title: "Fair Payments",
      description: "Secure escrow payments ensure fair compensation for quality work completed.",
    },
    {
      icon: Heart,
      title: "Community First",
      description: "Built for Liberians, by Liberians. We're committed to empowering our workforce.",
    },
  ];

  const team = [
    { name: "Mission", description: "Empowering Liberia's workforce through technology" },
    { name: "Vision", description: "A future where everyone has access to fair work opportunities" },
    { name: "Values", description: "Trust, Safety, Fairness, and Community" },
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
              About GigLink
            </span>
            <span className="text-xs text-neutral-400">Liberia's #1 Gig Platform</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 rounded-2xl md:rounded-3xl p-6 md:p-10 text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 size-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 size-40 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative">
            <div className="size-20 md:size-24 bg-white/20 backdrop-blur rounded-3xl flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl md:text-5xl font-bold">G</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">GigLink Liberia</h1>
            <p className="text-emerald-100 text-base md:text-lg max-w-2xl mx-auto mb-6">
              Connecting Liberia's workforce with opportunities. Built with trust, powered by community.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm">
              <Sparkles className="size-4" />
              <span className="text-emerald-100">Launched January 2024</span>
            </div>
          </div>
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
            const colorMap = {
              emerald: {
                bg: "bg-emerald-50 dark:bg-emerald-900/20",
                icon: "text-emerald-600 dark:text-emerald-400",
              },
              blue: {
                bg: "bg-blue-50 dark:bg-blue-900/20",
                icon: "text-blue-600 dark:text-blue-400",
              },
              purple: {
                bg: "bg-purple-50 dark:bg-purple-900/20",
                icon: "text-purple-600 dark:text-purple-400",
              },
              amber: {
                bg: "bg-amber-50 dark:bg-amber-900/20",
                icon: "text-amber-600 dark:text-amber-400",
              },
            };
            const colors = colorMap[stat.color as keyof typeof colorMap];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <div className={`inline-flex ${colors.bg} p-2 md:p-3 rounded-lg md:rounded-xl mb-2 md:mb-3`}>
                  <Icon className={`size-5 md:size-6 ${colors.icon}`} />
                </div>
                <p className="text-2xl md:text-3xl font-bold mb-1 text-neutral-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-neutral-900 dark:text-white">
            Our Story
          </h2>
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 md:p-8">
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              GigLink was founded in 2024 with a simple mission: to create opportunities for every Liberian. We saw a gap in the market for a trusted, secure platform that connects skilled workers with those who need their services.
            </p>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              From washing and dish washing to baby sitting and mechanic work, we believe every job matters. That's why we built our unique Star Bank rating system - to ensure quality, build trust, and create lasting professional relationships.
            </p>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Today, we're proud to serve all 15 counties of Liberia, connecting thousands of job givers with skilled professionals. Our ID verification system ensures safety, while our secure payment system guarantees fair compensation for work done.
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-neutral-900 dark:text-white">
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl p-6"
                >
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl w-fit mb-4">
                    <Icon className="size-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 text-neutral-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Mission, Vision, Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-neutral-900 dark:text-white">
            Our Principles
          </h2>
          <div className="space-y-4">
            {team.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 + index * 0.1 }}
                className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-6 md:p-8 text-white"
              >
                <h3 className="text-xl md:text-2xl font-bold mb-2">{item.name}</h3>
                <p className="text-emerald-100 text-sm md:text-base">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Get In Touch
          </h3>
          <div className="space-y-3 text-neutral-600 dark:text-neutral-400">
            <p className="flex items-center gap-2">
              <MapPin className="size-5 text-emerald-600 dark:text-emerald-400" />
              <span>Monrovia, Liberia</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-2xl">📧</span>
              <span>info@giglink.lr</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-2xl">📱</span>
              <span>+231 77 000 0000</span>
            </p>
          </div>
        </motion.div>

        {/* Version Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-center text-sm text-neutral-400 dark:text-neutral-500"
        >
          <p>GigLink v1.0.0</p>
          <p className="mt-1">© 2026 GigLink Liberia. All rights reserved.</p>
          <p className="mt-2">Built with ❤️ for Liberia</p>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
