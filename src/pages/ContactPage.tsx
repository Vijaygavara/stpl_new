import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, Send } from "lucide-react";

// ─────────────────────────────────────────────
// Smooth & fast animation variants
// ─────────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1], // snappy overshoot
    },
  },
};

const staggerMobile = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const cardVariants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
  },
  hover: {
    y: -8,
    scale: 1.03,
    boxShadow: "0 25px 60px rgba(59,130,246,0.38)",
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 24,
      mass: 0.7,
    },
  },
};

const formVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.008, transition: { duration: 0.4 } },
};

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Contact Section ================= */}
      <section className="relative py-20 px-5 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/images/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-[#020617]/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 items-center">

            {/* Left Section */}
            <div className="space-y-8">
              <button
                type="button"
                className="px-8 py-3 border border-blue-500 text-blue-400 rounded-full font-medium hover:bg-blue-500 hover:text-white transition-all"
              >
                Contact Us
              </button>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                We'd love to hear from you
              </h1>

              <p className="text-lg text-slate-300 max-w-lg">
                Have a general inquiry about STPL or need quick support?  
                We're here to help. Just use the form to submit your inquiry or click one of the links below.
              </p>

              {/* WhatsApp quick button in hero */}
              <a
                href="https://wa.me/7337369743"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-xl mt-6"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Right Section - Form */}
            <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 md:p-10">
              <h2 className="text-3xl font-bold mb-8">Tell us how we can help</h2>

              <form className="space-y-6">
                {/* Inquiry Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Inquiry Type</label>
                  <select className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none">
                    <option value="">Select</option>
                    <option value="general">General</option>
                    <option value="support">Support</option>
                    <option value="sales">Sales</option>
                  </select>
                </div>

                {/* Name */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Phone</label>
                    <input
                      type="tel"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-blue-500 outline-none resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                  >
                    Submit
                  </button>

                  {/* WhatsApp button next to Submit */}
                  <a
                    href="https://wa.me/7337369743"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                  >
                    <MessageCircle size={20} />
                    WhatsApp Chat
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Middle Section ================= */}
      <section className="py-20 px-5 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            Wherever you are, we are close to you
          </h1>

          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div>
              <strong className="text-blue-400 block mb-2 text-xl">Business Enquiry</strong>
              <a
                href="mailto:sales@stpl.network"
                className="text-lg hover:text-blue-400 transition-colors"
              >
                sales@stpl.network
              </a>
            </div>

            <div>
              <strong className="text-blue-400 block mb-2 text-xl">Support</strong>
              <a
                href="mailto:support@stpl.network"
                className="text-lg hover:text-blue-400 transition-colors"
              >
                support@stpl.network
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Animated Contact Categories + Form + Location + Map ================= */}
      <section className="py-16 md:py-24 px-5 md:px-6 bg-gradient-to-b from-slate-950 via-slate-950/90 to-[#020617]">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerMobile}
        >
          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-center mb-12 md:mb-16 text-blue-400 tracking-tight"
            variants={fadeInUp}
          >
            Contact us to know more about Sudhana Telecommunications Pvt Ltd
          </motion.h2>

          {/* 4 Categories Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20">
            {[
              { title: "Customer Support", desc: "For all technical and user help." },
              { title: "Feedback & Suggestions", desc: "Share ideas and improvements." },
              { title: "Media Inquiries", desc: "Contact us for press & collaborations." },
              { title: "24/7 Support", desc: "Our Engineers are 24/7 available." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="rest"
                whileHover="hover"
                variants={cardVariants}
                className="relative text-center p-6 md:p-8 bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/30 active:scale-[0.98] touch-manipulation"
              >
                {/* subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-blue-300 group-hover:text-blue-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Get in Touch Form */}
          <motion.div
            className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-2xl border border-slate-700/70 rounded-3xl p-6 md:p-10 lg:p-12 mb-16 md:mb-20 shadow-2xl"
            variants={fadeInUp}
            whileHover={formVariants}
          >
            <h3 className="text-3xl md:text-4xl font-extrabold text-center mb-10 md:mb-12 text-white tracking-tight">
              Get in Touch
            </h3>

            <form className="space-y-6 md:space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2.5">Name</label>
                  <input
                    type="text"
                    placeholder="Enter Your full name"
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3.5 md:py-4 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all duration-300 text-base"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2.5">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your Email ID"
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3.5 md:py-4 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all duration-300 text-base"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2.5">Message</label>
                <textarea
                  rows={5}
                  placeholder="Type here Your Message..."
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3.5 md:py-4 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-y transition-all duration-300 text-base"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 md:gap-5">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 md:py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-700/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send size={20} />
                  Submit
                </button>

                {/* <a
                  href="https://wa.me/7337369743"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 md:py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-green-700/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle size={20} />
                  WhatsApp Chat
                </a> */}
              </div>
            </form>
          </motion.div>

          {/* Location + Google Maps */}
          <motion.div
            className="max-w-6xl mx-auto bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-slate-700/70 overflow-hidden shadow-2xl"
            variants={fadeInUp}
            whileHover={{ scale: 1.005, transition: { duration: 0.45 } }}
          >
            <div className="grid lg:grid-cols-2">
              {/* Left – Text */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4 text-white">
                  <MapPin className="w-10 h-10 text-blue-500 flex-shrink-0" />
                  Our Location
                </h3>

                <p className="text-lg text-slate-300 leading-relaxed">
                  Ground Floor, Telecommunications Room,<br />
                  Purva Summit, White Field Rd,<br />
                  Opp. Tech Mahindra, HITEC City,<br />
                  Hyderabad, Telangana, India - 500081
                </p>
              </div>

              {/* Right – Google Maps Iframe */}
              <div className="min-h-[380px] md:min-h-[420px] lg:min-h-[500px]">
                <iframe
                  title="STPL Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.164896243473!2d78.3674494!3d17.4533242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9319d0e132e1%3A0x12dcefcb7fe621dd!2sSUDHANA%20TELECOMMUNICATIONS%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1695132541234!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
};

export default ContactPage;