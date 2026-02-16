import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ExternalLink, Globe, Building2, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const NewsRoomPage = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* ================= HERO ================= */}
      <section className="relative py-24 md:py-40 px-5 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-[#0a0f1f]"
          style={{ backgroundImage: "url('/assets/images/charminar-night.webp')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-blue-950/70 to-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Logo Badge */}
            <div className="inline-flex items-center justify-center mb-10">
              <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-indigo-700 p-1 shadow-2xl">
                <div className="w-full h-full bg-[#020617] rounded-xl flex items-center justify-center">
                  <span className="text-5xl md:text-7xl font-black text-white tracking-tighter">STPL</span>
                </div>
                <div className="absolute inset-0 rounded-2xl border border-cyan-400/40 animate-pulse-slow" />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Newsroom
            </h1>

            <p className="text-lg md:text-xl text-slate-200 max-w-4xl mx-auto leading-relaxed mb-10">
              Stay updated with the latest from Sudhana Telecommunications Pvt Ltd — your trusted partner for enterprise connectivity and digital infrastructure.
            </p>

            <div className="inline-flex flex-wrap justify-center gap-6 text-cyan-300 text-base md:text-lg">
              <span className="flex items-center gap-2">
                <Globe className="w-5 h-5" /> Global Reach
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <Building2 className="w-5 h-5" /> 4,117+ Enterprises
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= LATEST NEWS ================= */}
      <section className="py-20 px-5 bg-slate-950/40 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-cyan-300">
                Latest Updates & Press Releases
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                Stay informed about STPL's innovations, partnerships, awards, and contributions to India's digital infrastructure landscape.
              </p>
            </motion.div>

            {/* News Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "STPL Expands Carrier-Neutral Footprint in Hyderabad IT Parks",
                  date: "February 10, 2026",
                  excerpt: "New partnerships with RMZ and Auro Realty bring direct low-latency connectivity to over 1,200 enterprises.",
                  image: "/assets/images/news-hyderabad-it.jpg",
                  link: "#",
                },
                {
                  title: "99.9% Uptime Achieved Across All Service Locations",
                  date: "January 28, 2026",
                  excerpt: "Multi-carrier redundancy and 24/7 NOC monitoring deliver industry-leading reliability for enterprise clients.",
                  image: "/assets/images/news-uptime.jpg",
                  link: "#",
                },
                {
                  title: "STPL Launches Next-Gen SIP Trunking with Zoho CRM Integration",
                  date: "January 15, 2026",
                  excerpt: "Unified communications platform now offers seamless CRM screen-pop and ticket logging for better customer experience.",
                  image: "/assets/images/news-sip.jpg",
                  link: "#",
                },
              ].map((news, index) => (
                <motion.a
                  key={index}
                  href={news.link}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group block bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden hover:border-cyan-600/50 transition-all hover:shadow-2xl hover:shadow-cyan-900/20"
                >
                  <div
                    className="h-48 bg-cover bg-center relative"
                    style={{ backgroundImage: `url('${news.image}')` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-slate-400 mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {news.date}
                    </p>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-300 transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-slate-300 text-sm line-clamp-3 mb-4">
                      {news.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
                      Read more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MEDIA KIT ================= */}
      <section className="py-20 px-5 bg-slate-950/60 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-cyan-300"
          >
            Media Kit & Brand Assets
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto mb-12"
          >
            Download high-resolution logos, brand guidelines, product images, and press assets.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Logo Pack", desc: "Full-color, monochrome, transparent PNG/SVG versions" },
              { title: "Product Screenshots", desc: "High-res images of NOC dashboard, SIP platform, security stack" },
              { title: "Brand Guidelines", desc: "Color palette, typography, usage rules & do's/don'ts" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 hover:border-cyan-600/50 transition-all hover:shadow-cyan-900/20"
              >
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-300 mb-6">{item.desc}</p>
                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-medium rounded-lg transition-all">
                  Download Assets
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRESS CONTACT ================= */}
      <section className="py-20 px-5 bg-gradient-to-b from-slate-950 to-[#020617]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8 text-cyan-300"
          >
            Contact the Press Team
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto mb-12"
          >
            For media inquiries, interview requests, or press accreditation, reach out to our communications team.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-4 bg-slate-900/70 backdrop-blur-xl px-8 py-5 rounded-full border border-cyan-800/40 hover:border-cyan-600/60 transition-all">
              <Mail className="w-6 h-6 text-cyan-400" />
              <a href="mailto:media@stpl.network" className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium">
                media@stpl.network
              </a>
            </div>

            <div className="flex items-center gap-4 bg-slate-900/70 backdrop-blur-xl px-8 py-5 rounded-full border border-cyan-800/40 hover:border-cyan-600/60 transition-all">
              <Phone className="w-6 h-6 text-cyan-400" />
              <a href="tel:+917337369746" className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium">
                +91 7337369746
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsRoomPage;