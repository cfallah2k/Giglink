import { useState } from "react";
import { motion } from "motion/react";
import { Clock, MapPin, User, Star, CheckCircle } from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { JobCompletionModal } from "../components/JobCompletionModal";

interface ActiveJob {
  id: number;
  title: string;
  worker: string;
  workerRating: number;
  location: string;
  amount: number;
  status: "in-progress" | "pending-review";
  startTime: string;
  duration: string;
}

export function MyGigsPage() {
  const [activeJobs, setActiveJobs] = useState<ActiveJob[]>([
    {
      id: 1,
      title: "Dish Washer",
      worker: "John Smith",
      workerRating: 4.8,
      location: "Sinkor, Monrovia",
      amount: 10,
      status: "pending-review",
      startTime: "2:00 PM",
      duration: "1 Hour",
    },
    {
      id: 2,
      title: "Babysitter",
      worker: "Mary Johnson",
      workerRating: 4.9,
      location: "Congo Town",
      amount: 20,
      status: "in-progress",
      startTime: "3:30 PM",
      duration: "3 Hours",
    },
    {
      id: 3,
      title: "Car Mechanic",
      worker: "David Brown",
      workerRating: 4.7,
      location: "Old Road",
      amount: 40,
      status: "pending-review",
      startTime: "1:00 PM",
      duration: "2 Hours",
    },
  ]);

  const [selectedJob, setSelectedJob] = useState<ActiveJob | null>(null);

  const handleJobComplete = (rating: number, feedback: string) => {
    console.log("Job completed:", { rating, feedback });
    setActiveJobs(activeJobs.filter((job) => job.id !== selectedJob?.id));
    setSelectedJob(null);
  };

  const pendingReviewJobs = activeJobs.filter((job) => job.status === "pending-review");
  const inProgressJobs = activeJobs.filter((job) => job.status === "in-progress");

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4 sticky top-0 z-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">My Active Gigs</span>
              <span className="text-xs text-neutral-400 hidden md:block">Manage your posted jobs</span>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-8">
        {/* Pending Review Section */}
        {pendingReviewJobs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="size-6 text-amber-600" />
              <h2 className="text-xl md:text-2xl font-bold">Pending Your Review</h2>
              <span className="px-3 py-1 bg-amber-100 text-amber-600 text-xs font-medium rounded-full">
                {pendingReviewJobs.length}
              </span>
            </div>

            <div className="space-y-4">
              {pendingReviewJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white border-2 border-amber-200 rounded-2xl md:rounded-3xl p-5 md:p-6"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="size-14 md:size-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {job.worker.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg md:text-xl font-bold">{job.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="size-4 text-neutral-400" />
                            <p className="text-sm md:text-base text-neutral-600">{job.worker}</p>
                            <div className="flex items-center gap-1">
                              <Star className="size-4 fill-amber-500 text-amber-500" />
                              <span className="text-sm font-medium">{job.workerRating}</span>
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-amber-100 text-amber-600 text-xs font-medium rounded-full whitespace-nowrap">
                          REVIEW NOW
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs md:text-sm text-neutral-500 mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="size-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="size-4" />
                          <span>{job.startTime} · {job.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                        <p className="text-xl md:text-2xl font-bold text-emerald-600">${job.amount}</p>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedJob(job)}
                          className="px-6 py-3 bg-amber-600 text-white rounded-xl font-medium"
                        >
                          Confirm & Rate
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* In Progress Section */}
        {inProgressJobs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock className="size-6 text-blue-600" />
              <h2 className="text-xl md:text-2xl font-bold">In Progress</h2>
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
                {inProgressJobs.length}
              </span>
            </div>

            <div className="space-y-4">
              {inProgressJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-white border-2 border-blue-200 rounded-2xl md:rounded-3xl p-5 md:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="size-14 md:size-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {job.worker.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg md:text-xl font-bold">{job.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="size-4 text-neutral-400" />
                            <p className="text-sm md:text-base text-neutral-600">{job.worker}</p>
                            <div className="flex items-center gap-1">
                              <Star className="size-4 fill-amber-500 text-amber-500" />
                              <span className="text-sm font-medium">{job.workerRating}</span>
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full whitespace-nowrap">
                          IN PROGRESS
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs md:text-sm text-neutral-500 mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="size-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="size-4" />
                          <span>{job.startTime} · {job.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                        <p className="text-xl md:text-2xl font-bold text-emerald-600">${job.amount}</p>
                        <div className="flex items-center gap-2 text-blue-600">
                          <div className="size-2 bg-blue-600 rounded-full animate-pulse" />
                          <span className="text-sm font-medium">Worker is on the job</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {activeJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="size-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="size-12 text-neutral-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No Active Gigs</h3>
            <p className="text-neutral-500 mb-6">You don't have any active jobs at the moment</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-black text-white rounded-2xl font-bold"
            >
              Post a New Gig
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Job Completion Modal */}
      {selectedJob && (
        <JobCompletionModal
          jobTitle={selectedJob.title}
          workerName={selectedJob.worker}
          amount={selectedJob.amount}
          onComplete={handleJobComplete}
          onCancel={() => setSelectedJob(null)}
        />
      )}

      <BottomNav />
    </div>
  );
}