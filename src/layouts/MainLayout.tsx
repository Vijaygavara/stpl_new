import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import { Cookie, Shield, BarChart3, Settings, CheckCircle2, X, ChevronRight, ExternalLink } from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

// ─── COOKIE CATEGORY TYPES ──────────────────────────────────────────────────
type ConsentState = "pending" | "accepted" | "rejected" | "custom";

interface CookieCategory {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  required: boolean;
  enabled: boolean;
}

// ─── PROGRESS BAR (page load indicator) ─────────────────────────────────────
const PageProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const steps = [30, 65, 85, 100];
    const timers: ReturnType<typeof setTimeout>[] = [];
    steps.forEach((val, i) => {
      timers.push(setTimeout(() => {
        setProgress(val);
        if (val === 100) setTimeout(() => setVisible(false), 400);
      }, i * 220));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9999] h-[2px] bg-transparent"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 0.4, delay: progress === 100 ? 0.3 : 0 }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      {/* Glow head */}
      <motion.div
        className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-cyan-300/60 to-transparent blur-sm"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </motion.div>
  );
};

// ─── COOKIE TOGGLE ───────────────────────────────────────────────────────────
const CookieToggle: React.FC<{
  enabled: boolean;
  required: boolean;
  onChange: () => void;
}> = ({ enabled, required, onChange }) => (
  <button
    onClick={!required ? onChange : undefined}
    disabled={required}
    aria-checked={enabled}
    role="switch"
    className={`relative w-11 h-6 rounded-full flex-shrink-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
      required
        ? "cursor-not-allowed opacity-60"
        : "cursor-pointer"
    } ${enabled ? "bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.5)]" : "bg-slate-700"}`}
  >
    <motion.div
      className={`absolute top-1 left-1 w-4 h-4 rounded-full shadow-md ${
        enabled ? "bg-white" : "bg-slate-400"
      }`}
      animate={{ x: enabled ? 20 : 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    />
  </button>
);

// ─── MAIN LAYOUT ─────────────────────────────────────────────────────────────
const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consentState, setConsentState] = useState<ConsentState>("pending");
  const [showSuccess, setShowSuccess] = useState(false);

  const [categories, setCategories] = useState<CookieCategory[]>([
    {
      id: "essential",
      label: "Essential",
      description: "Required for core site functionality. Cannot be disabled.",
      icon: <Shield className="w-4 h-4" />,
      required: true,
      enabled: true,
    },
    {
      id: "analytics",
      label: "Analytics",
      description: "Help us understand how visitors interact with our website.",
      icon: <BarChart3 className="w-4 h-4" />,
      required: false,
      enabled: false,
    },
    {
      id: "marketing",
      label: "Marketing",
      description: "Used to deliver personalized ads and track campaign effectiveness.",
      icon: <ExternalLink className="w-4 h-4" />,
      required: false,
      enabled: false,
    },
    {
      id: "preferences",
      label: "Preferences",
      description: "Remember your settings like language and region.",
      icon: <Settings className="w-4 h-4" />,
      required: false,
      enabled: false,
    },
  ]);

  useEffect(() => {
    // Valid consent values — anything else (null, empty, corrupt) triggers the banner
    const VALID_CONSENT = ["accepted", "rejected", "custom"];
    const saved = localStorage.getItem("cookieConsent");

    // If no consent or an unrecognised / stale value → show banner
    if (!saved || !VALID_CONSENT.includes(saved)) {
      localStorage.removeItem("cookieConsent");
      localStorage.removeItem("cookiePreferences");
      const timer = setTimeout(() => setShowCookieBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const triggerSuccess = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setShowCookieBanner(false);
    }, 1800);
  }, []);

  const handleAcceptAll = useCallback(() => {
    setCategories((prev) => prev.map((c) => ({ ...c, enabled: true })));
    localStorage.setItem("cookieConsent", "accepted");
    setConsentState("accepted");
    triggerSuccess();
  }, [triggerSuccess]);

  const handleRejectNonEssential = useCallback(() => {
    setCategories((prev) => prev.map((c) => ({ ...c, enabled: c.required })));
    localStorage.setItem("cookieConsent", "rejected");
    setConsentState("rejected");
    triggerSuccess();
  }, [triggerSuccess]);

  const handleSaveCustom = useCallback(() => {
    const prefs = Object.fromEntries(categories.map((c) => [c.id, c.enabled]));
    localStorage.setItem("cookieConsent", "custom");
    localStorage.setItem("cookiePreferences", JSON.stringify(prefs));
    setConsentState("custom");
    triggerSuccess();
  }, [categories, triggerSuccess]);

  const handleManageSettings = useCallback(() => {
    setShowDetails((v) => !v);
  }, []);

  const handleDismiss = useCallback(() => {
    setShowCookieBanner(false);
  }, []);

  const toggleCategory = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id && !c.required ? { ...c, enabled: !c.enabled } : c))
    );
  };

  // ── Banner animation variants ──
  const bannerVariants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 30, mass: 1 },
    },
    exit: {
      y: "110%",
      opacity: 0,
      transition: { duration: 0.4, ease: [0.4, 0, 0.6, 1] },
    },
  };

  const detailsVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: {
      height: "auto",
      opacity: 1,
      transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: { duration: 0.25, ease: [0.4, 0, 0.6, 1] },
    },
  };

  const successVariants = {
    hidden: { scale: 0.8, opacity: 0, y: 10 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 400, damping: 20 },
    },
    exit: { scale: 0.9, opacity: 0, transition: { duration: 0.25 } },
  };

  return (
    <div className="flex min-h-screen flex-col font-sans bg-[#020617] text-white">
      {/* Page load progress bar */}
      <PageProgressBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 relative z-10">{children}</main>

      {/* Footer */}
      <Footer />

      {/* ════════════════════════════════════════════════════════════════
          ADVANCED COOKIE CONSENT BANNER
      ════════════════════════════════════════════════════════════════ */}
      <AnimatePresence mode="wait">
        {showCookieBanner && !showSuccess && (
          <motion.div
            key="cookie-banner"
            variants={bannerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 z-[9998]"
            role="dialog"
            aria-label="Cookie consent"
            aria-modal="true"
          >
            <div className="max-w-5xl mx-auto">
              <div
                className="relative rounded-2xl overflow-hidden border border-white/10"
                style={{
                  background: "linear-gradient(135deg, rgba(11,18,33,0.98) 0%, rgba(6,10,22,0.99) 100%)",
                  boxShadow: "0 -4px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(59,130,246,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                }}
              >
                {/* Top gradient border */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

                {/* Ambient glow */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-blue-600/8 blur-[50px] pointer-events-none" />

                {/* Dismiss button */}
                <motion.button
                  onClick={handleDismiss}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-colors z-10"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <div className="relative p-5 md:p-7">

                  {/* ── Header Row ── */}
                  <div className="flex items-start gap-4 mb-5">
                    <motion.div
                      className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center"
                      animate={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 4 }}
                    >
                      <Cookie className="w-5 h-5 text-blue-400" />
                    </motion.div>

                    <div className="flex-1 pr-8">
                      <h3 className="text-base font-bold text-white mb-1 tracking-tight">
                        We value your privacy
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        We use essential cookies to provide the best experience, understand marketing
                        efforts, and analyze traffic. We may share data with advertising partners to
                        reach potential customers.{" "}
                        <Link
                          to="/privacy-policy"
                          className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-medium transition-colors"
                        >
                          Privacy Policy
                        </Link>{" "}
                        &{" "}
                        <Link
                          to="/cookies"
                          className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-medium transition-colors"
                        >
                          Cookie Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </div>

                  {/* ── Expandable Details Panel ── */}
                  <AnimatePresence>
                    {showDetails && (
                      <motion.div
                        key="details"
                        variants={detailsVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="overflow-hidden"
                      >
                        <div className="mb-5 rounded-xl border border-white/8 bg-white/[0.02] p-4 space-y-3">
                          {categories.map((cat, i) => (
                            <motion.div
                              key={cat.id}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.06, duration: 0.25 }}
                              className="flex items-center justify-between gap-4 py-2.5 px-1 border-b border-white/5 last:border-0"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/15 flex items-center justify-center flex-shrink-0 text-blue-400">
                                  {cat.icon}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-white">{cat.label}</span>
                                    {cat.required && (
                                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded-full">
                                        Required
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-1">
                                    {cat.description}
                                  </p>
                                </div>
                              </div>
                              <CookieToggle
                                enabled={cat.enabled}
                                required={cat.required}
                                onChange={() => toggleCategory(cat.id)}
                              />
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* ── Action Row ── */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">

                    {/* Manage toggle */}
                    <motion.button
                      onClick={handleManageSettings}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 text-sm font-semibold text-slate-300 hover:text-white transition-all duration-200"
                    >
                      <Settings className="w-3.5 h-3.5" />
                      {showDetails ? "Hide Settings" : "Manage Settings"}
                      <motion.span
                        animate={{ rotate: showDetails ? 90 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </motion.span>
                    </motion.button>

                    <div className="hidden sm:block flex-1" />

                    {/* Reject */}
                    <motion.button
                      onClick={handleRejectNonEssential}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="px-5 py-2.5 rounded-xl border border-white/10 bg-slate-800/60 hover:bg-slate-700/60 hover:border-white/20 text-sm font-semibold text-slate-300 hover:text-white transition-all duration-200 text-center"
                    >
                      Reject Non-Essential
                    </motion.button>

                    {/* Save Custom (only when details open) */}
                    <AnimatePresence>
                      {showDetails && (
                        <motion.button
                          key="save-custom"
                          initial={{ opacity: 0, scale: 0.9, width: 0 }}
                          animate={{ opacity: 1, scale: 1, width: "auto" }}
                          exit={{ opacity: 0, scale: 0.9, width: 0 }}
                          onClick={handleSaveCustom}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className="px-5 py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-all duration-200 whitespace-nowrap overflow-hidden"
                        >
                          Save Preferences
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Accept All */}
                    <motion.button
                      onClick={handleAcceptAll}
                      whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(37,99,235,0.45)" }}
                      whileTap={{ scale: 0.97 }}
                      className="relative overflow-hidden px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-sm font-bold text-white transition-all duration-300 shadow-lg shadow-blue-900/30 text-center"
                    >
                      {/* Shimmer */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                        initial={{ translateX: "-100%" }}
                        animate={{ translateX: "200%" }}
                        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                      />
                      <span className="relative z-10">Accept All</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── SUCCESS STATE ── */}
        {showSuccess && (
          <motion.div
            key="success"
            variants={successVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999]"
          >
            <div
              className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-green-500/30 shadow-2xl shadow-green-900/20"
              style={{
                background: "linear-gradient(135deg, rgba(6,20,14,0.98), rgba(4,10,18,0.99))",
                backdropFilter: "blur(20px)",
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.1 }}
              >
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              </motion.div>
              <div>
                <p className="text-sm font-bold text-white">Preferences saved</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {consentState === "accepted"
                    ? "All cookies accepted"
                    : consentState === "rejected"
                    ? "Non-essential cookies disabled"
                    : "Custom preferences applied"}
                </p>
              </div>
              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 1.8, ease: "linear" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MainLayout;