import { motion } from "motion/react";
import { Search, Bell, Filter, MapPin, Clock, DollarSign, Star, Briefcase, Code, Wrench, Palette, Users, TrendingUp } from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { useState } from "react";

export function JobsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: "tech", label: "Tech", icon: Code, count: 24 },
    { id: "design", label: "Design", icon: Palette, count: 18 },
    { id: "trades", label: "Trades", icon: Wrench, count: 32 },
    { id: "business", label: "Business", icon: TrendingUp, count: 15 },
    { id: "quick-gigs", label: "Quick Gigs", icon: Users, count: 48 },
  ];

  const jobs = [
    {
      id: 1,
      title: "Dish Washer Needed",
      company: "Family Home - Sinkor",
      logo: "F",
      location: "Sinkor, Monrovia",
      salary: "$5 - $10",
      type: "1 Hour",
      posted: "30 min ago",
      applicants: 3,
      urgent: true,
      category: "quick-gigs",
      skills: ["Cleaning", "Reliable"],
    },
    {
      id: 2,
      title: "Babysitter for 3 Hours",
      company: "Sarah Johnson",
      logo: "S",
      location: "Congo Town",
      salary: "$15 - $20",
      type: "3 Hours",
      posted: "1 hour ago",
      applicants: 5,
      urgent: true,
      category: "quick-gigs",
      skills: ["Childcare", "Trustworthy"],
    },
    {
      id: 3,
      title: "Car Mechanic - Quick Fix",
      company: "Michael Davis",
      logo: "M",
      location: "Old Road",
      salary: "$25 - $40",
      type: "2 Hours",
      posted: "2 hours ago",
      applicants: 4,
      urgent: false,
      category: "quick-gigs",
      skills: ["Auto Repair", "Tools"],
    },
    {
      id: 4,
      title: "Laundry Service",
      company: "Emma Williams",
      logo: "E",
      location: "Paynesville",
      salary: "$8 - $12",
      type: "2 Hours",
      posted: "3 hours ago",
      applicants: 2,
      urgent: false,
      category: "quick-gigs",
      skills: ["Washing", "Ironing"],
    },
    {
      id: 5,
      title: "Full-Stack Developer",
      company: "TechStart Liberia",
      logo: "T",
      location: "Monrovia",
      salary: "$1,200 - $2,000",
      type: "Contract",
      posted: "2 hours ago",
      applicants: 12,
      urgent: true,
      category: "tech",
      skills: ["React", "Node.js", "MongoDB"],
    },
    {
      id: 6,
      title: "UI/UX Designer",
      company: "Creative Agency LR",
      logo: "C",
      location: "Sinkor, Monrovia",
      salary: "$800 - $1,200",
      type: "Contract",
      posted: "5 hours ago",
      applicants: 8,
      urgent: false,
      category: "design",
      skills: ["Figma", "Adobe XD", "Prototyping"],
    },
    {
      id: 7,
      title: "House Cleaner",
      company: "Residential Home",
      logo: "R",
      location: "Mamba Point",
      salary: "$20 - $30",
      type: "4 Hours",
      posted: "1 hour ago",
      applicants: 7,
      urgent: false,
      category: "quick-gigs",
      skills: ["Cleaning", "Organization"],
    },
    {
      id: 8,
      title: "Electrician",
      company: "BuildRight Construction",
      logo: "B",
      location: "Paynesville",
      salary: "$600 - $900",
      type: "Contract",
      posted: "3 hours ago",
      applicants: 5,
      urgent: true,
      category: "trades",
      skills: ["Wiring", "Installation", "Maintenance"],
    },
    {
      id: 9,
      title: "Cook Helper - Dinner Party",
      company: "Private Event",
      logo: "P",
      location: "Congo Town",
      salary: "$30 - $50",
      type: "4 Hours",
      posted: "2 hours ago",
      applicants: 6,
      urgent: true,
      category: "quick-gigs",
      skills: ["Cooking", "Food Prep"],
    },
    {
      id: 10,
      title: "Delivery Driver",
      company: "Local Business",
      logo: "L",
      location: "Central Monrovia",
      salary: "$10 - $15",
      type: "2 Hours",
      posted: "4 hours ago",
      applicants: 9,
      urgent: false,
      category: "quick-gigs",
      skills: ["Driving", "Navigation"],
    },
  ];

  const filteredJobs = selectedCategory
    ? jobs.filter((job) => job.category === selectedCategory)
    : jobs;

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
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">Browse Gigs</span>
              <span className="text-xs text-neutral-400 hidden md:block">Find your next opportunity</span>
            </div>
          </div>
          <button className="p-2 md:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors">
            <Filter className="size-5 md:size-6 text-neutral-900 dark:text-white" />
          </button>
        </div>
      </motion.header>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white border-b border-neutral-200 px-4 md:px-6 py-4 overflow-x-auto"
      >
        <div className="max-w-6xl mx-auto flex gap-2 md:gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(null)}
            className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-medium whitespace-nowrap transition-all text-sm md:text-base ${
              selectedCategory === null
                ? "bg-black text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            All Jobs ({jobs.length})
          </motion.button>
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl font-medium whitespace-nowrap transition-all text-sm md:text-base ${
                  selectedCategory === cat.id
                    ? "bg-black text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                <Icon className="size-4 md:size-5" />
                <span>{cat.label}</span>
                <span className="text-xs opacity-70">({cat.count})</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Jobs List */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-5 md:p-6 cursor-pointer hover:border-emerald-500 transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="size-12 md:size-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0">
                    {job.logo}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold mb-1 line-clamp-1">{job.title}</h3>
                    <p className="text-sm md:text-base text-neutral-600">{job.company}</p>
                  </div>
                </div>
                {job.urgent && (
                  <span className="px-2 md:px-3 py-1 bg-rose-100 text-rose-600 text-[10px] md:text-xs font-medium rounded-full whitespace-nowrap">
                    URGENT
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-wrap gap-3 md:gap-4 text-xs md:text-sm text-neutral-500 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="size-3 md:size-4" />
                  <span className="line-clamp-1">{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="size-3 md:size-4" />
                  <span className="whitespace-nowrap">{job.salary}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="size-3 md:size-4" />
                  <span className="whitespace-nowrap">{job.posted}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 md:px-3 py-1 bg-neutral-100 text-neutral-700 text-[10px] md:text-xs rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <div className="flex items-center gap-2">
                  <span className="px-2 md:px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] md:text-xs font-medium rounded-full">
                    {job.type}
                  </span>
                  <span className="text-xs md:text-sm text-neutral-500">
                    {job.applicants} applicants
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 md:px-6 py-2 bg-black text-white rounded-lg md:rounded-xl font-medium text-xs md:text-sm"
                >
                  Apply
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}