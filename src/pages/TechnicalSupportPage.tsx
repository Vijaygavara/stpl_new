import React from "react";
import { motion } from "framer-motion";

import { CheckCircle2 } from "lucide-react";
// import { Link } from "react-router-dom";
// import { PhoneCall, Mail, MessageCircle } from "lucide-react";
import {
  Headset,
  Ticket,
  Book,
  PhoneCall,
  FileText,
  Video,
  Wrench,
  Download,
  Mail,
  MessageCircle,
  Building2,
  Globe2,
  ShieldCheck,
  Cpu,
  Rocket,
} from "lucide-react";

const TechnicalSupportPage: React.FC = () => {
  // Stagger animation variant for cards
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      {/* Hero Section with STPL branding */}
    <section 
      className="relative flex items-center justify-center text-center px-5 py-32 md:py-40 bg-cover bg-center min-h-[70vh]"
      style={{
        backgroundImage: `url('https://img.freepik.com/free-photo/abstract-flowing-neon-wave-background_53876-101942.jpg?semt=ais_user_personalization&w=740&q=80')`,
      }}
    >
      <div className="relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          {/* STPL Logo-style branding */}
          <div className="mb-10">
            <div className="inline-block">
              <p className="mt-3 text-xl md:text-2xl font-medium text-blue-300 tracking-wide uppercase">
                Sudhana Telecommunications Pvt Ltd
              </p>
              <p className="mt-2 text-lg text-slate-300">
                Your Trusted Partner for Enterprise Connectivity & IT Infrastructure
              </p>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Technical Support Center
          </h1>

          <p className="text-lg md:text-2xl opacity-90 max-w-3xl mx-auto">
            Get expert help and resources for all your telecommunications needs
          </p>
        </motion.div>
      </div>
    </section>

      {/* Quick Support Actions */}
      <section className="py-20 px-5">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-blue-400"
          >
            Quick Support Actions
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                icon: <Headset className="w-12 h-12 text-blue-400" />,
                title: "24/7 Support",
                text: "Contact our technical team anytime",
                link: "#contact",
                linkText: "Get Help",
              },
              {
                icon: <Ticket className="w-12 h-12 text-blue-400" />,
                title: "Submit Ticket",
                text: "Create a support ticket for detailed assistance",
                link: "#ticket",
                linkText: "Raise Ticket",
              },
              {
                icon: <Book className="w-12 h-12 text-blue-400" />,
                title: "Knowledge Base",
                text: "Access our technical documentation",
                linkText: "Learn More",
                link: "#kb",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                className="text-center p-8 bg-slate-900/70 backdrop-blur-md rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex justify-center mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-300 mb-8">{item.text}</p>
                <a
                  href={item.link}
                  className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {item.linkText}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Support & Solutions Grid */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-blue-400"
          >
            Support & Solutions
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                title: "Network Connectivity",
                items: [
                  "Internet Connection Issues",
                  "Network Configuration",
                  "Speed Optimization",
                  "Router Setup",
                ],
              },
              {
                title: "VoIP Services",
                items: [
                  "Voice Quality Issues",
                  "Call Setup Problems",
                  "SIP Configuration",
                  "Echo Troubleshooting",
                ],
              },
              {
                title: "Security Solutions",
                items: [
                  "Firewall Configuration",
                  "VPN Setup",
                  "Security Patches",
                  "Threat Prevention",
                ],
              },
              {
                title: "Data Services",
                items: [
                  "Data Backup Solutions",
                  "Cloud Integration",
                  "Storage Management",
                  "Data Recovery",
                ],
              },
            ].map((section, idx) => (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -8 }}
                className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/10"
              >
                <h3 className="text-xl md:text-2xl font-bold mb-6 text-blue-300">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technical Resources */}
      <section className="py-20 px-5">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-blue-400"
          >
            Technical Resources
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: <FileText className="w-12 h-12 text-blue-400 mb-4" />,
                title: "Product Manuals",
                desc: "Detailed documentation for all our products",
                linkText: "View Manuals",
                link: "#manuals",
              },
              {
                icon: <Video className="w-12 h-12 text-blue-400 mb-4" />,
                title: "Video Tutorials",
                desc: "Step-by-step guides and tutorials",
                linkText: "Watch Now",
                link: "#tutorials",
              },
              {
                icon: <Wrench className="w-12 h-12 text-blue-400 mb-4" />,
                title: "Troubleshooting Tools",
                desc: "Diagnostic and repair tools",
                linkText: "Access Tools",
                link: "#tools",
              },
              {
                icon: <Download className="w-12 h-12 text-blue-400 mb-4" />,
                title: "Downloads",
                desc: "Software updates and utilities",
                linkText: "Download Now",
                link: "#downloads",
              },
            ].map((resource, idx) => (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                className="text-center p-8 bg-slate-900/70 backdrop-blur-md rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex justify-center mb-6">{resource.icon}</div>
                <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
                <p className="text-slate-400 mb-6 text-sm">{resource.desc}</p>
                <a
                  href={resource.link}
                  className="inline-block bg-blue-600/80 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {resource.linkText}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Support - Final CTA */}
      <section className="py-20 px-5 bg-gradient-to-br from-blue-900/40 to-indigo-900/40">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Need Additional Help?
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 grid-cols-1 md:grid-cols-3"
          >
            {[
              {
                icon: <PhoneCall className="w-10 h-10" />,
                title: "Call Support",
                content: (
                  <div className="space-y-3">
                    <a href="tel:04045474747" className="hover:underline block text-lg">
                      040-45474747
                    </a>
                    <a href="tel:+919515999449" className="hover:underline block text-lg">
                      +91 9515999449
                    </a>
                  </div>
                ),
              },
              {
                icon: <Mail className="w-10 h-10" />,
                title: "Email Support",
                content: (
                  <div className="space-y-3">
                    <a href="mailto:support@stpl.network" className="hover:underline block text-lg">
                      support@stpl.network
                    </a>
                    <a href="mailto:tech@stpl.network" className="hover:underline block text-lg">
                      tech@stpl.network
                    </a>
                  </div>
                ),
              },
              {
                icon: <MessageCircle className="w-10 h-10" />,
                title: "Live Chat",
                content: (
                  <div className="mt-4">
                    <p className="mb-6 text-lg">Available 24/7</p>
                    <button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
                      Start Chat Now
                    </button>
                  </div>
                ),
              },
            ].map((option, idx) => (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -8 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20 hover:border-blue-400 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
              >
                <div className="flex justify-center mb-6 opacity-90">{option.icon}</div>
                <h3 className="text-2xl font-bold mb-6">{option.title}</h3>
                <div className="space-y-2">{option.content}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default TechnicalSupportPage;