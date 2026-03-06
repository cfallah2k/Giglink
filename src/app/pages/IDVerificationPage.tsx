import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { Upload, FileText, Camera, CheckCircle, AlertCircle } from "lucide-react";

type IDType = "national-id" | "passport";

export function IDVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { method, contact } = location.state || {};
  
  const [idType, setIdType] = useState<IDType>("national-id");
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);
  const [idNumber, setIdNumber] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = (side: "front" | "back", file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (side === "front") {
        setFrontImage(reader.result as string);
      } else {
        setBackImage(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = async () => {
    if (!frontImage || (idType === "national-id" && !backImage) || !idNumber) return;

    setIsUploading(true);

    try {
      // In real implementation, upload to backend for verification
      console.log("Uploading ID for verification:", {
        idType,
        idNumber,
        frontImage: frontImage?.substring(0, 50),
        backImage: backImage?.substring(0, 50),
      });

      await new Promise(resolve => setTimeout(resolve, 2000));

      // Navigate to onboarding
      navigate("/onboarding", { state: { method, contact } });
    } catch (error) {
      console.error("Error uploading ID:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4 sticky top-0 z-10"
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">
                ID Verification
              </span>
              <span className="text-xs text-neutral-400">Required for account security</span>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-2xl mx-auto px-4 md:px-6 py-8">
        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-2xl p-4 md:p-6 mb-8"
        >
          <div className="flex gap-3">
            <AlertCircle className="size-5 md:size-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-1">Why we need this</h3>
              <p className="text-sm md:text-base text-blue-800 dark:text-blue-200">
                We verify all users to maintain a safe and trusted community. Your information is encrypted and secure.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ID Type Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <label className="text-sm md:text-base font-medium mb-3 block text-neutral-900 dark:text-white">
            Select ID Type
          </label>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIdType("national-id")}
              className={`p-4 md:p-6 rounded-2xl border-2 transition-all ${
                idType === "national-id"
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                  : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              }`}
            >
              <FileText className={`size-8 md:size-10 mb-2 mx-auto ${
                idType === "national-id" ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400"
              }`} />
              <p className={`font-medium text-sm md:text-base ${
                idType === "national-id" ? "text-emerald-900 dark:text-emerald-100" : "text-neutral-600 dark:text-neutral-400"
              }`}>
                National ID Card
              </p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIdType("passport")}
              className={`p-4 md:p-6 rounded-2xl border-2 transition-all ${
                idType === "passport"
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                  : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800"
              }`}
            >
              <FileText className={`size-8 md:size-10 mb-2 mx-auto ${
                idType === "passport" ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400"
              }`} />
              <p className={`font-medium text-sm md:text-base ${
                idType === "passport" ? "text-emerald-900 dark:text-emerald-100" : "text-neutral-600 dark:text-neutral-400"
              }`}>
                Passport
              </p>
            </motion.button>
          </div>
        </motion.div>

        {/* ID Number */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <label className="text-sm md:text-base font-medium mb-2 block text-neutral-900 dark:text-white">
            {idType === "national-id" ? "National ID Number" : "Passport Number"}
          </label>
          <input
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            placeholder={idType === "national-id" ? "Enter your ID number" : "Enter your passport number"}
            className="w-full px-4 md:px-5 py-4 md:py-5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl md:rounded-2xl outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-neutral-900 dark:text-white text-sm md:text-base"
          />
        </motion.div>

        {/* Upload Front */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <label className="text-sm md:text-base font-medium mb-3 block text-neutral-900 dark:text-white">
            {idType === "national-id" ? "Front of ID Card" : "Passport Photo Page"}
          </label>
          <label className="block cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload("front", file);
              }}
              className="hidden"
            />
            <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
              frontImage
                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400"
            }`}>
              {frontImage ? (
                <div className="space-y-3">
                  <img src={frontImage} alt="ID Front" className="max-h-48 mx-auto rounded-lg" />
                  <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle className="size-5" />
                    <span className="font-medium">Uploaded Successfully</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <Camera className="size-12 md:size-16 text-neutral-400 mx-auto" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      Upload or Take Photo
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      Make sure all details are clearly visible
                    </p>
                  </div>
                </div>
              )}
            </div>
          </label>
        </motion.div>

        {/* Upload Back (only for National ID) */}
        {idType === "national-id" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <label className="text-sm md:text-base font-medium mb-3 block text-neutral-900 dark:text-white">
              Back of ID Card
            </label>
            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload("back", file);
                }}
                className="hidden"
              />
              <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                backImage
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                  : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400"
              }`}>
                {backImage ? (
                  <div className="space-y-3">
                    <img src={backImage} alt="ID Back" className="max-h-48 mx-auto rounded-lg" />
                    <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle className="size-5" />
                      <span className="font-medium">Uploaded Successfully</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Camera className="size-12 md:size-16 text-neutral-400 mx-auto" />
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-white mb-1">
                        Upload or Take Photo
                      </p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Make sure all details are clearly visible
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </label>
          </motion.div>
        )}

        {/* Continue Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          disabled={isUploading || !frontImage || (idType === "national-id" && !backImage) || !idNumber}
          className="w-full py-4 md:py-5 bg-black dark:bg-white text-white dark:text-black rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
        >
          {isUploading ? (
            <div className="size-5 md:size-6 border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black rounded-full animate-spin" />
          ) : (
            <>
              <span>Continue</span>
              <Upload className="size-5 md:size-6" />
            </>
          )}
        </motion.button>

        {/* Security Note */}
        <p className="text-xs md:text-sm text-center text-neutral-500 dark:text-neutral-400 mt-6">
          🔒 Your ID information is encrypted and only used for verification purposes
        </p>
      </div>
    </div>
  );
}
