import React from "react";
import { motion } from "framer-motion";
import { Shield, Lock, EyeOff, Scale, Clock, Mail, Phone } from "lucide-react";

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

const DoNotSellMyInfo = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Hero Banner ================= */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden">
        {/* Background image + gradient overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/stpl-buildingnetwork.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-[#020617]/95" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-4 mb-8 justify-center">
              {/* <Shield className="w-16 h-16 md:w-20 md:h-20 text-red-500" /> */}

              {/* Animated heading with rolling word */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                Do Not Sell My{" "}
                <motion.span
                  initial={{ rotateX: 90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="inline-block"
                >
                  Information
                </motion.span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-red-300 font-medium mb-6">
              Sudhana Telecommunications Pvt Ltd (STPL)
            </p>

            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              At STPL, we respect your privacy rights. This page explains how you can opt out of the sale or sharing of your personal information under applicable privacy laws.
            </p>
          </motion.div>
        </div>
      </section>


      {/* ================= Main Content ================= */}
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
                Sudhana Telecommunications Pvt Ltd (“STPL”) respects your privacy rights and is committed to providing you with choices about how your personal information is used. Under applicable privacy laws (including but not limited to the California Consumer Privacy Act – CCPA, as amended by the CPRA, and relevant Indian data protection regulations), you have the right to opt out of the “sale” or “sharing” of your personal information.
              </p>

              <p className="mt-6">
                STPL does <strong>not sell</strong> your personal information to third parties for monetary consideration in the traditional sense. However, we may engage in activities that qualify as “sharing” or “selling” under some privacy laws (for example, sharing identifiers with advertising partners or analytics providers to serve targeted ads).
              </p>

              <p className="mt-6">
                If you wish to exercise your right to opt out of the sale or sharing of your personal information, you can submit a request using the methods below.
              </p>
            </motion.div>

            {/* How to Opt Out */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-red-400 flex items-center gap-3">
                  <EyeOff className="w-8 h-8" /> How to Submit an Opt-Out Request
                </h3>

                <ul className="list-disc pl-5 space-y-4 mt-6 text-slate-300">
                  <li>
                    <strong>Email:</strong> Send your request to{" "}
                    <a
                      href="mailto:privacy@stpl.network"
                      className="text-red-400 hover:text-red-300 transition-colors underline"
                    >
                      privacy@stpl.network
                    </a>
                  </li>
                  <li>
                    <strong>Phone:</strong> Call us at{" "}
                    <a
                      href="tel:+917337369746"
                      className="text-red-400 hover:text-red-300 transition-colors underline"
                    >
                      +91-7337369746
                    </a>
                  </li>
                  <li>
                    <strong>Online Form:</strong> Use the form on our{" "}
                    <a href="/contact" className="text-red-400 hover:text-red-300 transition-colors underline">
                      Contact Us
                    </a>{" "}
                    page and select “Do Not Sell My Info” as the inquiry type.
                  </li>
                </ul>

                <p className="mt-6 text-slate-300">
                  We will verify your request and respond within the time frame required by applicable law (usually 45 days, extendable by another 45 days if necessary).
                </p>
              </div>
            </motion.div>

            {/* What Happens After Opt-Out */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-red-400">
                  What Happens When You Opt Out?
                </h3>
                <p className="text-slate-300">
                  Once we process your verified opt-out request:
                </p>
                <ul className="list-disc pl-5 space-y-3 mt-4 text-slate-300">
                  <li>We will stop sharing or selling your personal information for targeted advertising or cross-context behavioral advertising.</li>
                  <li>We will not discriminate against you for exercising your rights (no price/service differences based on opt-out).</li>
                  <li>Essential cookies and first-party analytics required for site functionality will continue to operate.</li>
                </ul>
              </div>
            </motion.div>

            {/* Authorized Agent & Global Privacy Control */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-4 text-red-400">
                  Authorized Agents & Global Privacy Controls
                </h3>
                <p className="text-slate-300 mb-4">
                  You may authorize an agent to submit an opt-out request on your behalf. We may ask for proof of authorization.
                </p>
                <p className="text-slate-300">
                  We also honor browser-based Global Privacy Control (GPC) signals where applicable.
                </p>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div variants={fadeInUp}>
              <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-8 md:p-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-red-400">
                  Questions or Need Assistance?
                </h3>

                <p className="text-lg text-slate-300 mb-8">
                  Contact our Privacy Team:
                </p>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                  <div className="flex items-center gap-3">
                    <Mail className="w-6 h-6 text-red-400" />
                    <a href="mailto:privacy@stpl.network" className="hover:text-red-300 transition-colors">
                      privacy@stpl.network
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-red-400" />
                    <a href="tel:+917337369746" className="hover:text-red-300 transition-colors">
                      +91-7337369746
                    </a>
                  </div>
                </div>

                <p className="mt-10 text-slate-400">
                  All inquiries governed by Indian law • Exclusive jurisdiction: Hyderabad, Telangana
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default DoNotSellMyInfo;