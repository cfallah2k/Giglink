import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Camera, User, MapPin, FileText } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ProfilePage() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    fullName: "",
    city: "Monrovia",
    bio: "",
  });

  const handleSave = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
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
        className="px-4 md:px-6 py-6 md:py-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 text-neutral-900 dark:text-white">
          Complete Your Profile
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 text-center mb-8 md:mb-12">
          Help others get to know you better.
        </p>

        {/* Profile Card */}
        <div className="max-w-lg mx-auto bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl md:rounded-3xl p-6 md:p-8 space-y-6">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="size-24 md:size-28 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                <User className="size-10 md:size-12 text-neutral-300 dark:text-neutral-500" />
              </div>
              <button className="absolute bottom-0 right-0 size-10 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                <Camera className="size-5 text-white" />
              </button>
            </motion.div>
            <p className="text-sm text-neutral-400 mt-3">Upload Profile Picture</p>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <User className="size-4" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-4 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* City */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <MapPin className="size-4" />
              <span>City</span>
            </label>
            <select
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-4 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer"
            >
              <option value="Monrovia">Monrovia</option>
              <option value="Gbarnga">Gbarnga</option>
              <option value="Buchanan">Buchanan</option>
              <option value="Ganta">Ganta</option>
              <option value="Kakata">Kakata</option>
              <option value="Zwedru">Zwedru</option>
              <option value="Voinjama">Voinjama</option>
              <option value="Harper">Harper</option>
              <option value="Pleebo">Pleebo</option>
              <option value="Tubmanburg">Tubmanburg</option>
            </select>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <FileText className="size-4" />
              <span>Bio / About You</span>
            </label>
            <textarea
              placeholder="Describe your business or the types of jobs you post..."
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={5}
              className="w-full px-4 py-4 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
            />
          </div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="w-full py-4 md:py-5 bg-black dark:bg-white text-white dark:text-black rounded-xl md:rounded-2xl font-bold text-sm md:text-base"
          >
            Save Profile & Continue
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}