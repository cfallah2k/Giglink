import { motion } from "motion/react";
import { ArrowLeft, CheckCircle, Clock, XCircle, Upload, FileText, Camera, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";
import { useState } from "react";

export function IDVerificationStatusPage() {
  const navigate = useNavigate();
  
  // Mock verification status - in real app, this would come from backend
  const [verificationStatus] = useState<"verified" | "pending" | "rejected" | "not-started">("verified");
  
  const statusConfig = {
    verified: {
      icon: CheckCircle,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
      title: "ID Verified",
      description: "Your identity has been successfully verified",
      cardBg: "from-emerald-600 to-emerald-700",
    },
    pending: {
      icon: Clock,
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      title: "Verification Pending",
      description: "We're reviewing your documents. This usually takes 24-48 hours.",
      cardBg: "from-amber-600 to-amber-700",
    },
    rejected: {
      icon: XCircle,
      iconColor: "text-rose-600 dark:text-rose-400",
      iconBg: "bg-rose-50 dark:bg-rose-900/20",
      title: "Verification Failed",
      description: "We couldn't verify your documents. Please submit new documents.",
      cardBg: "from-rose-600 to-rose-700",
    },
    "not-started": {
      icon: Upload,
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-50 dark:bg-blue-900/20",
      title: "Not Verified",
      description: "You haven't submitted your ID documents yet",
      cardBg: "from-blue-600 to-blue-700",
    },
  };

  const config = statusConfig[verificationStatus];
  const Icon = config.icon;

  const verificationDetails = {
    idType: "National ID Card",
    idNumber: "LIB-123456789",
    fullName: "John Smith",
    dateOfBirth: "January 15, 1990",
    submittedOn: "January 20, 2024",
    verifiedOn: "January 21, 2024",
  };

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
              ID Verification
            </span>
            <span className="text-xs text-neutral-400">Security & Trust</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`bg-gradient-to-br ${config.cardBg} rounded-2xl md:rounded-3xl p-6 md:p-8 text-white`}
        >
          <div className="flex items-start gap-4">
            <div className="size-16 md:size-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center flex-shrink-0">
              <Icon className="size-8 md:size-10" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{config.title}</h2>
              <p className="text-white/80 text-sm md:text-base mb-4">{config.description}</p>
              {verificationStatus === "verified" && (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="size-5" />
                  <span>Verified on {verificationDetails.verifiedOn}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Verification Details (if verified) */}
        {verificationStatus === "verified" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
              Verification Details
            </h2>
            <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
              {[
                { label: "ID Type", value: verificationDetails.idType, icon: FileText },
                { label: "ID Number", value: verificationDetails.idNumber, icon: FileText },
                { label: "Full Name", value: verificationDetails.fullName, icon: FileText },
                { label: "Date of Birth", value: verificationDetails.dateOfBirth, icon: FileText },
                { label: "Submitted", value: verificationDetails.submittedOn, icon: Clock },
                { label: "Verified", value: verificationDetails.verifiedOn, icon: CheckCircle },
              ].map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div key={index} className="p-4 md:p-6 flex items-center gap-4">
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl">
                      <ItemIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.label}</p>
                      <p className="font-bold text-neutral-900 dark:text-white">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Benefits of ID Verification
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {[
              {
                icon: CheckCircle,
                title: "Build Trust",
                description: "Verified badge on your profile",
                color: "emerald",
              },
              {
                icon: Upload,
                title: "More Opportunities",
                description: "Access to premium gigs",
                color: "blue",
              },
              {
                icon: Clock,
                title: "Faster Payments",
                description: "Quick withdrawal processing",
                color: "purple",
              },
              {
                icon: AlertCircle,
                title: "Account Protection",
                description: "Enhanced security features",
                color: "amber",
              },
            ].map((benefit, index) => {
              const BenefitIcon = benefit.icon;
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
              const colors = colorMap[benefit.color as keyof typeof colorMap];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl p-4 md:p-6"
                >
                  <div className={`${colors.bg} p-3 rounded-xl w-fit mb-3`}>
                    <BenefitIcon className={`size-6 ${colors.icon}`} />
                  </div>
                  <h3 className="font-bold text-neutral-900 dark:text-white mb-1 text-sm md:text-base">
                    {benefit.title}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Action Button */}
        {verificationStatus !== "verified" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/id-verification")}
              className="w-full py-4 md:py-5 bg-black dark:bg-white text-white dark:text-black rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <Camera className="size-5" />
              <span>
                {verificationStatus === "rejected" ? "Submit New Documents" : "Start Verification"}
              </span>
            </motion.button>
          </motion.div>
        )}

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-2xl p-4 md:p-6"
        >
          <div className="flex gap-3">
            <AlertCircle className="size-5 md:size-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-1 text-sm md:text-base">
                Your Data is Safe
              </h3>
              <p className="text-sm md:text-base text-blue-800 dark:text-blue-200">
                All ID documents are encrypted and stored securely. We never share your personal information without your consent.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
