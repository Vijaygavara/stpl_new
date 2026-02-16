import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Building2, Scale } from "lucide-react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const TrustPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-24">
      {/* ================= TRUST SECTION – Hero ================= */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden min-h-[70vh] flex items-center justify-center">
        {/* Background Image + Dark Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/Trust-Hands.jpg')",
          }}
        >
          {/* Darker overlay so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent drop-shadow-lg"
            >
              Enablement Starts With Trust
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-slate-200 max-w-4xl mx-auto mb-12 leading-relaxed font-light drop-shadow-md"
            >
              At Sudhana Telecommunications Pvt Ltd (STPL), we earn the trust of our clients by delivering industry-leading security, compliance, and privacy. With over 7 years of experience, we provide reliable and innovative telecom solutions to empower businesses worldwide.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <a
                href="#request-demo"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-lg rounded-full transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Request a Demo
              </a>

              <a
                href="#download-security"
                className="inline-flex items-center px-10 py-5 border-2 border-cyan-400 text-cyan-300 hover:bg-cyan-950/40 font-bold text-lg rounded-full transition-all hover:scale-105"
              >
                Download Security Overview
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= COMPLIANCE SECTION ================= */}
      <section className="py-20 px-5 bg-slate-950/40 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-cyan-400"
          >
            Compliance
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed"
          >
            We comply with industry-standard security regulations and frameworks, undergoing regular audits to maintain transparency and trust.
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Secure Network Infrastructure",
                desc: "Our systems follow strict data protection protocols ensuring encrypted, resilient, and compliant network operations.",
              },
              {
                icon: Building2,
                title: "DOT Compliant",
                desc: "Our telecom and data services adhere to the guidelines issued by India's Department of Telecommunications (DOT).",
              },
              {
                icon: Scale,
                title: "TRAI-Aligned",
                desc: "We align with TRAI (Telecom Regulatory Authority of India) directives for transparency, fair usage, and user privacy.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-8 shadow-lg hover:shadow-blue-900/30 transition-all duration-300 flex flex-col items-center text-center"
              >
                <item.icon className="w-12 h-12 text-cyan-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4 text-slate-200">{item.title}</h3>
                <p className="text-slate-300">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= TRUSTED CONNECTIONS + VIDEO ================= */}
      <section className="py-20 px-5 bg-gradient-to-b from-slate-950/80 to-[#020617]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="space-y-6 px-4 lg:px-0"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">Trusted Connections</h2>
              <p className="text-xl text-slate-300 leading-relaxed">
                We build secure and reliable connections to keep your data protected while delivering seamless performance across platforms.
              </p>
            </motion.div>

            {/* Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-cyan-800/40 aspect-video"
            >
              <video
                src="/Trust-Video.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 px-5 bg-linear-to-b from-[#020617]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-cyan-300">
              See How STPL Can Help You Connect Faster
            </h2>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="#request-demo"
                className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-xl rounded-full transition-all shadow-2xl hover:shadow-blue-700/40"
              >
                Request Demo
              </a>

              <a
                href="/contact"
                className="inline-flex items-center px-12 py-6 border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-950/40 font-bold text-xl rounded-full transition-all"
              >
                Click Here!
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default TrustPage;