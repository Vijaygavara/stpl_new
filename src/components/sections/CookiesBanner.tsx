import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
    console.log("All cookies accepted");
    // → Add GA / tracking init here if needed
  };

  const rejectNonEssential = () => {
    localStorage.setItem("cookieConsent", "partial");
    setIsVisible(false);
    console.log("Non-essential cookies rejected");
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-t border-blue-800/50 shadow-2xl p-5 md:p-6"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-slate-200 text-base md:text-lg">
            We use cookies to enhance your experience, analyze usage, and deliver personalized content. By continuing to browse, you agree to our{" "}
            <Link to="/cookies" className="text-cyan-400 hover:text-cyan-300 underline font-medium">
              Cookies Policy
            </Link>.
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={rejectNonEssential}
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all font-medium"
            >
              Reject non-essential
            </button>
            <button
              onClick={acceptAll}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Accept All
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieBanner;