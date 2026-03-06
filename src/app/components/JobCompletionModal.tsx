import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Check, X } from "lucide-react";

interface JobCompletionProps {
  jobTitle: string;
  workerName: string;
  amount: number;
  onComplete: (rating: number, feedback: string) => void;
  onCancel: () => void;
}

export function JobCompletionModal({ jobTitle, workerName, amount, onComplete, onCancel }: JobCompletionProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    if (rating > 0) {
      setShowSuccess(true);
      setTimeout(() => {
        onComplete(rating, feedback);
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
        onClick={onCancel}
      >
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-lg p-6 md:p-8 max-h-[90vh] overflow-y-auto"
        >
          {!showSuccess ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Confirm Job Completion</h2>
                <button
                  onClick={onCancel}
                  className="p-2 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  <X className="size-6" />
                </button>
              </div>

              {/* Job Details */}
              <div className="bg-neutral-50 rounded-2xl p-6 mb-6">
                <p className="text-sm text-neutral-500 mb-1">Job Completed</p>
                <h3 className="text-xl font-bold mb-3">{jobTitle}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-neutral-600">Worker: {workerName}</p>
                  <p className="text-2xl font-bold text-emerald-600">${amount}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <label className="text-sm font-medium mb-3 block">
                  Rate {workerName}'s Performance
                </label>
                <div className="flex items-center justify-center gap-2 md:gap-3 py-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`size-10 md:size-12 transition-all ${
                          star <= (hoveredRating || rating)
                            ? "fill-amber-500 text-amber-500"
                            : "text-neutral-300"
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>
                {rating > 0 && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-neutral-600"
                  >
                    {rating === 5 && "Excellent! ⭐"}
                    {rating === 4 && "Great job! 👍"}
                    {rating === 3 && "Good work! ✓"}
                    {rating === 2 && "Needs improvement"}
                    {rating === 1 && "Not satisfied"}
                  </motion.p>
                )}
              </div>

              {/* Feedback */}
              <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">
                  Feedback (Optional)
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share your experience with this worker..."
                  rows={4}
                  className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-2xl outline-none focus:border-emerald-500 transition-all resize-none"
                />
              </div>

              {/* Info Box */}
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 mb-6">
                <p className="text-sm text-amber-800">
                  <strong>Star Bank System:</strong> Your rating will be added to {workerName}'s Star Bank, helping other employers make informed decisions. Payment will be released immediately upon confirmation.
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCancel}
                  className="flex-1 py-4 border-2 border-neutral-200 rounded-2xl font-bold hover:bg-neutral-50 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  disabled={rating === 0}
                  className="flex-1 py-4 bg-black text-white rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm & Pay
                </motion.button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="size-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="size-10 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Job Completed! ✨</h3>
              <p className="text-neutral-600 mb-4">
                Payment of ${amount} has been released to {workerName}
              </p>
              <div className="flex items-center justify-center gap-2 text-amber-600">
                <Star className="size-6 fill-amber-500" />
                <p className="font-bold">+{rating} Stars added to Star Bank</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
