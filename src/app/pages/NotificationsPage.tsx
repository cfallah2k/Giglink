import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Bell, Mail, MessageSquare, Briefcase, DollarSign, Star, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";

interface NotificationItem {
  id: number;
  type: "job" | "message" | "payment" | "rating" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: any;
  iconBg: string;
  iconColor: string;
}

export function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      type: "job",
      title: "New Gig Match",
      description: "A new mechanic gig in Sinkor matches your skills",
      time: "5 min ago",
      read: false,
      icon: Briefcase,
      iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      id: 2,
      type: "message",
      title: "New Message",
      description: "Sarah Johnson sent you a message about the washing gig",
      time: "1 hour ago",
      read: false,
      icon: MessageSquare,
      iconBg: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      id: 3,
      type: "payment",
      title: "Payment Received",
      description: "You received $45 for Baby Sitting - Sinkor",
      time: "3 hours ago",
      read: false,
      icon: DollarSign,
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
      id: 4,
      type: "rating",
      title: "New Rating",
      description: "You received a 5-star rating from Michael Brown",
      time: "5 hours ago",
      read: true,
      icon: Star,
      iconBg: "bg-purple-50 dark:bg-purple-900/20",
      iconColor: "text-purple-600 dark:text-purple-400",
    },
    {
      id: 5,
      type: "system",
      title: "Profile Verified",
      description: "Your ID verification has been approved",
      time: "1 day ago",
      read: true,
      icon: Bell,
      iconBg: "bg-rose-50 dark:bg-rose-900/20",
      iconColor: "text-rose-600 dark:text-rose-400",
    },
  ]);

  const [settings, setSettings] = useState({
    jobAlerts: true,
    messages: true,
    payments: true,
    ratings: true,
    systemUpdates: true,
    emailNotifications: false,
    smsNotifications: true,
  });

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4 sticky top-0 z-10"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
            >
              <ArrowLeft className="size-5 md:size-6 text-neutral-900 dark:text-white" />
            </button>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">
                Notifications
              </span>
              {unreadCount > 0 && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400">
                  {unreadCount} unread
                </span>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium"
            >
              Mark all read
            </button>
          )}
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Notifications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">Recent</h2>
          <div className="space-y-3">
            {notifications.map((notification, index) => {
              const Icon = notification.icon;
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  onClick={() => markAsRead(notification.id)}
                  className={`bg-white dark:bg-neutral-800 border-2 rounded-xl md:rounded-2xl p-4 md:p-5 cursor-pointer transition-all hover:border-emerald-500 dark:hover:border-emerald-400 ${
                    notification.read 
                      ? "border-neutral-200 dark:border-neutral-700" 
                      : "border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10"
                  }`}
                >
                  <div className="flex gap-3 md:gap-4">
                    <div className={`flex-shrink-0 ${notification.iconBg} p-3 rounded-xl h-fit`}>
                      <Icon className={`size-5 md:size-6 ${notification.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-bold text-neutral-900 dark:text-white text-sm md:text-base">
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="size-2 bg-emerald-500 rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-2">
                        {notification.description}
                      </p>
                      <p className="text-xs md:text-sm text-neutral-400 dark:text-neutral-500">
                        {notification.time}
                      </p>
                    </div>
                    <ChevronRight className="size-5 text-neutral-400 flex-shrink-0 mt-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Notification Preferences
          </h2>
          
          <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
            {/* Push Notifications */}
            <div className="p-4 md:p-6">
              <h3 className="font-bold text-neutral-900 dark:text-white mb-4">Push Notifications</h3>
              <div className="space-y-3">
                {[
                  { key: "jobAlerts", label: "Job Alerts", description: "New gigs matching your skills" },
                  { key: "messages", label: "Messages", description: "New messages from employers" },
                  { key: "payments", label: "Payments", description: "Payment confirmations and updates" },
                  { key: "ratings", label: "Ratings & Reviews", description: "New ratings from employers" },
                  { key: "systemUpdates", label: "System Updates", description: "App updates and announcements" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-neutral-900 dark:text-white text-sm md:text-base">
                        {item.label}
                      </p>
                      <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                      className={`relative w-12 md:w-14 h-6 md:h-7 rounded-full transition-colors ${
                        settings[item.key as keyof typeof settings]
                          ? "bg-emerald-500"
                          : "bg-neutral-300 dark:bg-neutral-600"
                      }`}
                    >
                      <div
                        className={`absolute top-1 size-4 md:size-5 bg-white rounded-full transition-transform ${
                          settings[item.key as keyof typeof settings] ? "translate-x-7 md:translate-x-8" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Communication Channels */}
            <div className="p-4 md:p-6">
              <h3 className="font-bold text-neutral-900 dark:text-white mb-4">Communication Channels</h3>
              <div className="space-y-3">
                {[
                  { key: "emailNotifications", label: "Email Notifications", icon: Mail },
                  { key: "smsNotifications", label: "SMS Notifications", icon: MessageSquare },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Icon className="size-5 text-neutral-400" />
                        <p className="font-medium text-neutral-900 dark:text-white text-sm md:text-base">
                          {item.label}
                        </p>
                      </div>
                      <button
                        onClick={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                        className={`relative w-12 md:w-14 h-6 md:h-7 rounded-full transition-colors ${
                          settings[item.key as keyof typeof settings]
                            ? "bg-emerald-500"
                            : "bg-neutral-300 dark:bg-neutral-600"
                        }`}
                      >
                        <div
                          className={`absolute top-1 size-4 md:size-5 bg-white rounded-full transition-transform ${
                            settings[item.key as keyof typeof settings] ? "translate-x-7 md:translate-x-8" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
