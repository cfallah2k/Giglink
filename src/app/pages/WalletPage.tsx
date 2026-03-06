import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowDownLeft, DollarSign, TrendingUp, CreditCard, Star, X, Smartphone, Check } from "lucide-react";
import { BottomNav } from "../components/BottomNav";

type WithdrawMethod = "mobile-money" | "orange-money";
type PaymentMethod = "mobile-money" | "orange-money" | "visa" | "mastercard";

export function WalletPage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedWithdrawMethod, setSelectedWithdrawMethod] = useState<WithdrawMethod | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const transactions = [
    {
      id: 1,
      type: "credit" as const,
      title: "Payment Received",
      from: "TechStart Liberia",
      amount: 1200,
      date: "Today, 2:30 PM",
      status: "completed",
      stars: 5,
    },
    {
      id: 2,
      type: "debit" as const,
      title: "Withdrawal to Mobile Money",
      from: "077 XXX XXX",
      amount: 500,
      date: "Yesterday, 10:15 AM",
      status: "completed",
    },
    {
      id: 3,
      type: "credit" as const,
      title: "Payment Received",
      from: "Creative Agency LR",
      amount: 800,
      date: "Feb 23, 4:20 PM",
      status: "completed",
      stars: 4,
    },
    {
      id: 4,
      type: "debit" as const,
      title: "Service Fee (2%)",
      from: "GigLink Platform",
      amount: 24,
      date: "Feb 23, 4:20 PM",
      status: "completed",
    },
    {
      id: 5,
      type: "credit" as const,
      title: "Quick Gig - Dish Washing",
      from: "Sarah Johnson",
      amount: 150,
      date: "Feb 22, 11:30 AM",
      status: "pending",
      stars: 5,
    },
  ];

  const handleWithdraw = () => {
    // Process withdrawal
    console.log("Withdrawing:", { method: selectedWithdrawMethod, amount: withdrawAmount, phone: phoneNumber });
    setShowWithdrawModal(false);
    setSelectedWithdrawMethod(null);
    setWithdrawAmount("");
    setPhoneNumber("");
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">Wallet</span>
              <span className="text-xs text-neutral-400 hidden md:block">Manage your earnings</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Balance Card */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 rounded-3xl md:rounded-[2rem] p-6 md:p-8 text-white mb-6 md:mb-8 shadow-xl"
        >
          <div className="flex items-start justify-between mb-8 md:mb-12">
            <div>
              <p className="text-emerald-200 text-xs md:text-sm mb-1 md:mb-2">Total Balance</p>
              <h2 className="text-4xl md:text-5xl font-bold">$3,456</h2>
            </div>
            <div className="size-10 md:size-12 bg-white/20 backdrop-blur rounded-xl md:rounded-2xl flex items-center justify-center">
              <DollarSign className="size-5 md:size-6" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div>
              <p className="text-emerald-200 text-xs md:text-sm mb-1">Available</p>
              <p className="text-xl md:text-2xl font-bold">$2,100</p>
            </div>
            <div>
              <p className="text-emerald-200 text-xs md:text-sm mb-1">Pending</p>
              <p className="text-xl md:text-2xl font-bold">$1,356</p>
            </div>
          </div>
        </motion.div>

        {/* Star Bank Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl md:rounded-[2rem] p-6 md:p-8 text-white mb-6 md:mb-8 shadow-xl"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="size-5 md:size-6 fill-white" />
                <p className="text-amber-100 text-xs md:text-sm">Star Bank™ Rating</p>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">4.8 / 5.0</h2>
              <p className="text-amber-100 text-sm md:text-base">Total Stars Earned: 486 ⭐</p>
            </div>
            <div className="size-10 md:size-12 bg-white/20 backdrop-blur rounded-xl md:rounded-2xl flex items-center justify-center">
              <Star className="size-5 md:size-6 fill-white" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
            <p className="text-xs md:text-sm text-amber-100">
              Your Star Bank rating is based on {42} completed jobs. Employers rate you after each gig to help build your reputation.
            </p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowWithdrawModal(true)}
            className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-4 md:p-6 text-left hover:border-emerald-500 transition-all"
          >
            <div className="size-10 md:size-12 bg-emerald-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-3">
              <ArrowUpRight className="size-5 md:size-6 text-emerald-600" />
            </div>
            <p className="font-bold text-sm md:text-base mb-1">Withdraw</p>
            <p className="text-xs md:text-sm text-neutral-500">Mobile Money</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-4 md:p-6 text-left hover:border-emerald-500 transition-all"
          >
            <div className="size-10 md:size-12 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-3">
              <TrendingUp className="size-5 md:size-6 text-blue-600" />
            </div>
            <p className="font-bold text-sm md:text-base mb-1">Analytics</p>
            <p className="text-xs md:text-sm text-neutral-500">View earnings</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPaymentModal(true)}
            className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-4 md:p-6 text-left hover:border-emerald-500 transition-all"
          >
            <div className="size-10 md:size-12 bg-purple-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-3">
              <CreditCard className="size-5 md:size-6 text-purple-600" />
            </div>
            <p className="font-bold text-sm md:text-base mb-1">Add Payment</p>
            <p className="text-xs md:text-sm text-neutral-500">Payment method</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-4 md:p-6 text-left hover:border-emerald-500 transition-all"
          >
            <div className="size-10 md:size-12 bg-amber-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-3">
              <Star className="size-5 md:size-6 text-amber-600 fill-amber-600" />
            </div>
            <p className="font-bold text-sm md:text-base mb-1">Star Bank</p>
            <p className="text-xs md:text-sm text-neutral-500">View ratings</p>
          </motion.button>
        </motion.div>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-xl md:text-2xl font-bold">Recent Transactions</h3>
            <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm md:text-base">
              View All
            </button>
          </div>

          <div className="space-y-3 md:space-y-4">
            {transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="bg-white border-2 border-neutral-200 rounded-2xl md:rounded-3xl p-4 md:p-6"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div
                    className={`size-12 md:size-14 ${
                      transaction.type === "credit" ? "bg-emerald-50" : "bg-rose-50"
                    } rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0`}
                  >
                    {transaction.type === "credit" ? (
                      <ArrowDownLeft className={`size-5 md:size-6 text-emerald-600`} />
                    ) : (
                      <ArrowUpRight className={`size-5 md:size-6 text-rose-600`} />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 min-w-0 mr-2">
                        <h4 className="font-bold text-sm md:text-base truncate">{transaction.title}</h4>
                        <p className="text-xs md:text-sm text-neutral-500 truncate">{transaction.from}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold text-base md:text-lg whitespace-nowrap ${
                            transaction.type === "credit" ? "text-emerald-600" : "text-rose-600"
                          }`}
                        >
                          {transaction.type === "credit" ? "+" : "-"}${transaction.amount}
                        </p>
                        {transaction.stars && (
                          <div className="flex items-center gap-1 justify-end mt-1">
                            <Star className="size-3 md:size-4 fill-amber-500 text-amber-500" />
                            <span className="text-xs md:text-sm font-medium text-amber-600">
                              +{transaction.stars}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs md:text-sm text-neutral-400">{transaction.date}</p>
                      <span
                        className={`px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-medium ${
                          transaction.status === "completed"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Withdraw Modal */}
      <AnimatePresence>
        {showWithdrawModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowWithdrawModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-lg p-6 md:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Withdraw Funds</h2>
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="p-2 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  <X className="size-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Amount */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Amount to Withdraw</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-neutral-400" />
                    <input
                      type="number"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-12 pr-4 py-4 bg-neutral-50 border-2 border-neutral-200 rounded-2xl outline-none focus:border-emerald-500 transition-all text-lg font-bold"
                    />
                  </div>
                  <p className="text-sm text-neutral-500 mt-2">Available: $2,100</p>
                </div>

                {/* Withdrawal Method */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Select Withdrawal Method</label>
                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedWithdrawMethod("mobile-money")}
                      className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        selectedWithdrawMethod === "mobile-money"
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-neutral-200 hover:border-neutral-300"
                      }`}
                    >
                      <div className="size-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Smartphone className="size-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold">Mobile Money (MTN)</p>
                        <p className="text-sm text-neutral-500">Instant transfer</p>
                      </div>
                      {selectedWithdrawMethod === "mobile-money" && (
                        <Check className="size-6 text-emerald-600" />
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedWithdrawMethod("orange-money")}
                      className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        selectedWithdrawMethod === "orange-money"
                          ? "border-orange-500 bg-orange-50"
                          : "border-neutral-200 hover:border-neutral-300"
                      }`}
                    >
                      <div className="size-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Smartphone className="size-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold">Orange Money</p>
                        <p className="text-sm text-neutral-500">Instant transfer</p>
                      </div>
                      {selectedWithdrawMethod === "orange-money" && (
                        <Check className="size-6 text-orange-600" />
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Phone Number */}
                {selectedWithdrawMethod && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <label className="text-sm font-medium mb-2 block">
                      {selectedWithdrawMethod === "mobile-money" ? "MTN" : "Orange"} Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. 077 000 000"
                      className="w-full px-4 py-4 bg-neutral-50 border-2 border-neutral-200 rounded-2xl outline-none focus:border-emerald-500 transition-all"
                    />
                  </motion.div>
                )}

                {/* Withdraw Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWithdraw}
                  disabled={!selectedWithdrawMethod || !withdrawAmount || !phoneNumber}
                  className="w-full py-4 bg-black text-white rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Withdrawal
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Method Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-lg p-6 md:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Add Payment Method</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  <X className="size-6" />
                </button>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-4 rounded-2xl border-2 border-neutral-200 hover:border-emerald-500 transition-all flex items-center gap-4"
                >
                  <div className="size-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Smartphone className="size-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-bold">Mobile Money (MTN)</p>
                    <p className="text-sm text-neutral-500">Link your MTN account</p>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-4 rounded-2xl border-2 border-neutral-200 hover:border-orange-500 transition-all flex items-center gap-4"
                >
                  <div className="size-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Smartphone className="size-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-bold">Orange Money</p>
                    <p className="text-sm text-neutral-500">Link your Orange account</p>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-4 rounded-2xl border-2 border-neutral-200 hover:border-blue-500 transition-all flex items-center gap-4"
                >
                  <div className="size-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <CreditCard className="size-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-bold">Visa / Mastercard</p>
                    <p className="text-sm text-neutral-500">Add debit or credit card</p>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}