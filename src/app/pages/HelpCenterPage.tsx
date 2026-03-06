import { motion } from "motion/react";
import { ArrowLeft, HelpCircle, MessageSquare, Book, Phone, Mail, Search, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export function HelpCenterPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const quickActions = [
    {
      icon: MessageSquare,
      title: "Contact Support",
      description: "Get help from our team",
      color: "emerald",
      action: () => {},
    },
    {
      icon: Book,
      title: "User Guide",
      description: "Learn how to use GigLink",
      color: "blue",
      action: () => {},
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "+231 77 000 0000",
      color: "purple",
      action: () => {},
    },
  ];

  const faqs: FAQItem[] = [
    {
      category: "Getting Started",
      question: "How do I create an account?",
      answer: "To create an account, tap 'Join Now' on the landing page, enter your phone number or email, verify with the OTP code sent to you, upload your National ID or Passport for verification, and complete your profile setup.",
    },
    {
      category: "Getting Started",
      question: "What documents do I need for ID verification?",
      answer: "You need either a Liberian National ID Card (front and back) or a valid Passport (photo page). Make sure the document is clear and all details are visible.",
    },
    {
      category: "Payments",
      question: "How does the Star Bank payment system work?",
      answer: "Star Bank is our secure escrow payment system. When a job giver posts a gig, the payment is held securely. Once you complete the job and it's approved, the payment is released to your wallet. You can then withdraw to Mobile Money or Orange Money.",
    },
    {
      category: "Payments",
      question: "How do I withdraw my earnings?",
      answer: "Go to your Wallet, tap 'Withdraw', select Mobile Money or Orange Money, enter the amount and your number, and confirm. Withdrawals are processed within 24 hours.",
    },
    {
      category: "Jobs",
      question: "How do I apply for a gig?",
      answer: "Browse available gigs on the Dashboard or Jobs page, tap on a gig to view details, tap 'Apply Now', and submit your application with any required information.",
    },
    {
      category: "Jobs",
      question: "What types of gigs are available?",
      answer: "GigLink offers various gigs including washing, dish washing, baby sitting, mechanic work, and many more. Gigs can be as short as 1 hour or longer-term contracts.",
    },
    {
      category: "Ratings",
      question: "How does the Star Bank rating system work?",
      answer: "After completing a job, employers rate you out of 5 stars. Your average rating is displayed on your profile and helps build trust with future employers. Higher ratings lead to more job opportunities.",
    },
    {
      category: "Ratings",
      question: "Can I improve my rating?",
      answer: "Yes! Complete jobs professionally, communicate clearly, arrive on time, and deliver quality work. Each positive rating improves your overall Star Bank score.",
    },
    {
      category: "Safety",
      question: "Is GigLink safe to use?",
      answer: "Yes! All users are verified with National ID or Passport. Payments are held in secure escrow. We never share your personal information without consent.",
    },
    {
      category: "Safety",
      question: "What should I do if there's a problem with a job?",
      answer: "Contact our support team immediately through the Help Center. We'll mediate any disputes and ensure fair resolution for both parties.",
    },
  ];

  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(faqs.map(faq => faq.category)));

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
              Help Center
            </span>
            <span className="text-xs text-neutral-400">We're here to help</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white text-center"
        >
          <div className="size-16 md:size-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="size-8 md:size-10" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">How can we help you?</h1>
          <p className="text-emerald-100 text-sm md:text-base">
            Search our help articles or contact support
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <Search className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 size-5 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help articles..."
            className="w-full pl-12 md:pl-14 pr-4 md:pr-6 py-4 md:py-5 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-sm md:text-base placeholder:text-neutral-400"
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              const colorMap = {
                emerald: {
                  bg: "bg-emerald-50 dark:bg-emerald-900/20",
                  icon: "text-emerald-600 dark:text-emerald-400",
                  border: "border-emerald-200 dark:border-emerald-800",
                },
                blue: {
                  bg: "bg-blue-50 dark:bg-blue-900/20",
                  icon: "text-blue-600 dark:text-blue-400",
                  border: "border-blue-200 dark:border-blue-800",
                },
                purple: {
                  bg: "bg-purple-50 dark:bg-purple-900/20",
                  icon: "text-purple-600 dark:text-purple-400",
                  border: "border-purple-200 dark:border-purple-800",
                },
              };
              const colors = colorMap[action.color as keyof typeof colorMap];
              
              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={action.action}
                  className={`${colors.bg} border-2 ${colors.border} rounded-xl md:rounded-2xl p-4 md:p-6 text-left`}
                >
                  <Icon className={`size-6 md:size-8 ${colors.icon} mb-3`} />
                  <h3 className="font-bold text-neutral-900 dark:text-white mb-1 text-sm md:text-base">
                    {action.title}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400">
                    {action.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ by Category */}
        {categories.map((category, categoryIndex) => {
          const categoryFAQs = filteredFAQs.filter(faq => faq.category === category);
          
          if (categoryFAQs.length === 0) return null;

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + categoryIndex * 0.1 }}
            >
              <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-900 dark:text-white">
                {category}
              </h2>
              <div className="bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl divide-y divide-neutral-200 dark:divide-neutral-700">
                {categoryFAQs.map((faq, index) => {
                  const faqIndex = faqs.indexOf(faq);
                  const isExpanded = expandedFAQ === faqIndex;
                  
                  return (
                    <motion.button
                      key={faqIndex}
                      onClick={() => setExpandedFAQ(isExpanded ? null : faqIndex)}
                      className="w-full p-4 md:p-6 text-left hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-neutral-900 dark:text-white mb-2 text-sm md:text-base">
                            {faq.question}
                          </h3>
                          {isExpanded && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed"
                            >
                              {faq.answer}
                            </motion.p>
                          )}
                        </div>
                        <motion.div
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="size-5 text-neutral-400 flex-shrink-0" />
                        </motion.div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}

        {/* Contact Support Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white"
        >
          <h3 className="text-xl md:text-2xl font-bold mb-2">Still need help?</h3>
          <p className="text-blue-100 mb-6 text-sm md:text-base">
            Our support team is available 24/7 to assist you
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Phone className="size-5" />
              </div>
              <div>
                <p className="text-sm text-blue-100">Phone</p>
                <p className="font-bold">+231 77 000 0000</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Mail className="size-5" />
              </div>
              <div>
                <p className="text-sm text-blue-100">Email</p>
                <p className="font-bold">support@giglink.lr</p>
              </div>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-6 py-3 md:py-4 bg-white text-blue-600 rounded-xl font-bold text-sm md:text-base"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
