import React from "react";
import { motion } from "framer-motion";
import { Cookie, Settings, ShieldCheck, Clock, Scale, Mail, Phone } from "lucide-react";

// Animation variants (consistent with your site)
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.015,
    transition: { duration: 0.3, type: "spring", stiffness: 400 },
  },
};

const CookiesPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Hero Banner ================= */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-[#020617]/95" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <Cookie className="w-16 h-16 md:w-20 md:h-20 text-amber-400" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Cookies Policy
              </h1>
            </div>

            {/* <p className="text-xl md:text-2xl text-amber-300 font-medium mb-6">
              Sudhana Telecommunications Pvt Ltd (STPL)
            </p> */}

            {/* <p className="text-lg text-slate-300 max-w-4xl mx-auto">
              Last Updated: February 12, 2026
            </p> */}
          </motion.div>
        </div>
      </section>

      {/* ================= Main Cookies Content ================= */}
      <section className="py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-16"
          >
            {/* Introduction */}
            <motion.div variants={fadeInUp} className="prose prose-invert max-w-none text-lg leading-relaxed">
              <p>
                Sudhana Telecommunications Pvt Ltd (“STPL”) uses cookies and similar tracking technologies to improve your browsing experience, analyze site usage, personalize content, and deliver relevant advertisements. This Cookies Policy explains what cookies are, how we use them, the types we use, and your choices regarding them.
              </p>

              <p className="mt-6">
                By continuing to use our website or services, you consent to our use of cookies as described in this policy. You can manage your preferences at any time through our cookie banner or your browser settings.
              </p>
            </motion.div>

            {/* What are Cookies */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-amber-300 flex items-center gap-3">
                  <Cookie className="w-8 h-8" /> What Are Cookies?
                </h3>
                <p className="text-slate-300">
                  Cookies are small text files stored on your device (computer, smartphone, tablet) when you visit a website. They allow the site to remember your actions and preferences (e.g., login status, language, font size, other display settings) over a period of time, so you don’t have to re-enter them whenever you return or navigate from one page to another.
                </p>
              </div>
            </motion.div>

            {/* Types of Cookies */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-amber-300">
                  Types of Cookies We Use
                </h3>

                <div className="space-y-8 mt-6">
                  <div>
                    <h4 className="text-xl font-bold text-slate-200 mb-2">Essential Cookies</h4>
                    <p className="text-slate-300">
                      These cookies are necessary for the website to function properly. They enable core features like security, network management, login sessions, and page navigation. They cannot be disabled.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-200 mb-2">Performance & Analytics Cookies</h4>
                    <p className="text-slate-300">
                      These cookies help us understand how visitors interact with the site (e.g., most visited pages, bounce rate, time spent). We use anonymized data from Google Analytics to improve performance and user experience.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-200 mb-2">Functional Cookies</h4>
                    <p className="text-slate-300">
                      These remember your preferences (e.g., dark mode, language, region) so you have a consistent experience across visits.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-200 mb-2">Advertising & Targeting Cookies</h4>
                    <p className="text-slate-300">
                      These are used to show relevant ads based on your interests. They may be set by third-party ad networks (e.g., Google Ads). We do not use them to collect sensitive personal data.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Managing Cookies */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-amber-300 flex items-center gap-3">
                  <Settings className="w-8 h-8" /> How to Manage Cookies
                </h3>
                <p className="text-slate-300">
                  You can control or disable cookies at any time:
                </p>
                <ul className="list-disc pl-5 space-y-3 mt-4 text-slate-300">
                  <li>Use our cookie consent banner (appears on first visit)</li>
                  <li>Adjust settings in your browser (Chrome, Firefox, Safari, Edge)</li>
                  <li>Use privacy tools or extensions (e.g., uBlock Origin, Privacy Badger)</li>
                </ul>
                <p className="mt-6 text-slate-300">
                  Note: Disabling cookies may affect site functionality (e.g., login sessions, personalized content, or form submissions).
                </p>
              </div>
            </motion.div>

            {/* Third-Party Cookies */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-amber-300">
                  Third-Party Cookies & Services
                </h3>
                <p className="text-slate-300 mb-4">
                  We use trusted third-party services that may set cookies:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-300">
                  <li>Google Analytics & Google Tag Manager (analytics & performance tracking)</li>
                  <li>Google reCAPTCHA (spam and bot protection on forms)</li>
                  <li>Payment gateways (Razorpay, PayU, etc. — secure transaction processing)</li>
                  <li>Cloudflare (CDN, DDoS protection, security headers)</li>
                </ul>
                <p className="mt-6 text-slate-300">
                  These providers have their own privacy and cookie policies — please refer to their websites for details.
                </p>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-8 md:p-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-amber-300">
                  Questions About Cookies?
                </h3>

                <p className="text-lg text-slate-300 mb-8">
                  Contact us if you have any questions or need assistance managing your cookie preferences:
                </p>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                  <div className="flex items-center gap-3">
                    <Mail className="w-6 h-6 text-blue-400" />
                    <a href="mailto:privacy@stpl.network" className="hover:text-blue-300 transition-colors">
                      privacy@stpl.network
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-blue-400" />
                    <a href="tel:+917337369746" className="hover:text-blue-300 transition-colors">
                      +91-7337369746
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      
    </main>
  );
};

export default CookiesPage;