import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wifi,
  Building2,
  ShieldCheck,
  Network,
  Clock,
  Calendar,
  ArrowRight,
  TrendingUp,
  X,
} from 'lucide-react';

// Telecom-themed images (replace with your own later)
const articleImages = [
  "https://images.unsplash.com/photo-1604869515882-4d10fa4b0492?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // fiber & network
  "https://www.spectra.co/resources/uploads/article/main/1763707887_main_images_MPLS_or_Internet_Leased_Line.png", // modern office building
  "https://cdn.prod.website-files.com/67e7d06f4e3f231ee5df2b76/6981d2b0f4f7a9ede997d5d4_leased-line-business-fiber-optic.jpeg", // data connectivity
  "https://incotelgroup.com/wp-content/uploads/2024/08/97229c9e-4071-4cf8-9167-859d51963375.jpeg", // business communication
  "https://infraon.io/blog/wp-content/uploads/2023/11/businessman-working-with-business-analytics-data-management-system-computer-online-document-management-metrics-connected-database-corporate-strategy-finance-operations-sales-min.jpg", // server room / infrastructure
];

const InsightsPage = () => {
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  const articles = [
    {
      id: 1,
      title: "Why 99.99% Uptime is No Longer Enough in 2025–2026",
      excerpt: "How mission-critical enterprises are moving toward carrier-neutral redundancy to survive regional outages.",
      fullContent: "In today’s digital economy, even five minutes of downtime can cost millions. STPL’s carrier-neutral model ensures intelligent routing and auto-failover across multiple national and regional carriers. With 24/7 proactive monitoring using SolarWinds, Zabbix, and Grafana, we detect and resolve issues before they impact your business.",
      category: "Network Reliability",
      date: "Feb 5, 2026",
      readTime: "9 min",
      icon: ShieldCheck,
      gradient: "from-blue-700 to-indigo-800",
      image: articleImages[0],
      stats: { uptime: "99.999%", model: "Carrier-Neutral", monitoring: "24/7 NOC" }
    },
    {
      id: 2,
      title: "In-Building Solutions: The Hidden Bottleneck in Hybrid Work",
      excerpt: "Why most IT parks still suffer from dead zones and how modern IBS delivers consistent performance.",
      fullContent: "STPL specializes in professional In-Building Solutions (IBS) for major IT parks in Hyderabad. Using GPON fiber, structured cabling, and high-density Wi-Fi, we eliminate dead zones and deliver seamless coverage across every floor — from basement to rooftop.",
      category: "IBS & Indoor Coverage",
      date: "Jan 28, 2026",
      readTime: "11 min",
      icon: Building2,
      gradient: "from-emerald-700 to-teal-800",
      image: articleImages[1],
      stats: { coverage: "100%", technology: "GPON + Wi-Fi 6", buildings: "Major IT Hubs" }
    },
    {
      id: 3,
      title: "Internet Leased Lines vs Broadband: The 2026 Perspective",
      excerpt: "A clear comparison of symmetrical ILL, shared broadband, and SD-WAN for enterprise environments.",
      fullContent: "STPL offers true dedicated Internet Leased Lines (ILL) with 1:1 contention ratio and symmetrical speeds. Combined with Metro Ethernet and redundant paths, we guarantee low latency and high availability — ideal for VoIP, cloud applications, and mission-critical operations.",
      category: "Connectivity",
      date: "Jan 20, 2026",
      readTime: "10 min",
      icon: Wifi,
      gradient: "from-cyan-700 to-blue-800",
      image: articleImages[2],
      stats: { bandwidth: "Symmetrical", redundancy: "Multi-Path", sla: "99.9%" }
    },
    {
      id: 4,
      title: "SIP Trunking + UCaaS: The Leap for Hybrid Offices",
      excerpt: "Replacing legacy PRI lines with SIP trunking to reduce costs while improving quality and analytics.",
      fullContent: "STPL’s SIP Trunking solutions integrate seamlessly with Zoho CRM and provide real-time call analytics, auto-attendants, and elastic capacity. Our 24/7 support team ensures uninterrupted voice and collaboration services for hybrid and remote teams.",
      category: "Voice & UC",
      date: "Jan 12, 2026",
      readTime: "8 min",
      icon: Network,
      gradient: "from-purple-700 to-pink-800",
      image: articleImages[3],
      stats: { savings: "40-60%", integration: "Zoho CRM", support: "24/7" }
    },
    {
      id: 5,
      title: "Carrier-Neutral Advantage in Hyderabad IT Parks",
      excerpt: "Why leading enterprises prefer carrier-neutral infrastructure over single-carrier models.",
      fullContent: "STPL operates as a true gateway provider — not tied to any single carrier. This gives our clients the best available route at all times. We are deeply embedded in major IT buildings including RMZ, Rajapushpa, Auro Realty, Gowra, and Puravankara.",
      category: "Infrastructure Strategy",
      date: "Dec 30, 2025",
      readTime: "12 min",
      icon: TrendingUp,
      gradient: "from-amber-700 to-orange-800",
      image: articleImages[4],
      stats: { model: "Carrier-Neutral", locations: "Hyderabad IT Hubs", advantage: "No Vendor Lock-in" }
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-20 pb-24 text-slate-300">
      {/* Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative max-w-3xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image in Modal */}
              <div className="relative h-64 md:h-80">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
              </div>

              <div className="p-8 md:p-10">
                <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${selectedArticle.gradient} px-4 py-1.5 text-xs font-bold text-white`}>
                  <selectedArticle.icon size={18} />
                  {selectedArticle.category}
                </div>

                <h2 className="text-3xl font-bold text-white mt-6 mb-6 leading-tight">
                  {selectedArticle.title}
                </h2>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {Object.entries(selectedArticle.stats).map(([key, val]: any) => (
                    <div key={key} className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{key}</p>
                      <p className="text-blue-400 font-bold text-lg mt-1">{val}</p>
                    </div>
                  ))}
                </div>

                <p className="text-slate-200 leading-relaxed text-[17px]">
                  {selectedArticle.fullContent}
                </p>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="mt-10 w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-white transition-all"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rest of your original code remains unchanged below */}
      {/* Header */}
      <section className="px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-400">
            <TrendingUp className="h-4 w-4" /> Connectivity Intelligence
          </div>
          <h1 className="mb-6 text-5xl md:text-6xl font-extrabold text-white">Latest Thinking in Digital Infrastructure</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">Technical deep-dives for CIOs and IT Decision Makers in 2026.</p>
        </motion.div>
      </section>

      {/* Grid with Images & Animation */}
      <section className="px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -12 }}
                onClick={() => setSelectedArticle(article)}
                className="group cursor-pointer"
              >
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl">
                      <article.icon className="text-white" size={22} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex gap-4 text-xs text-slate-500 font-medium mb-4">
                      <span><Calendar size={14} className="inline mr-1" />{article.date}</span>
                      <span><Clock size={14} className="inline mr-1" />{article.readTime}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {article.title}
                    </h2>

                    <p className="text-slate-400 text-[15px] leading-relaxed mb-6 flex-grow line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm mt-auto">
                      Read Full Insights
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section (unchanged) */}
      <section className="mt-32 px-6">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-Linear-to-b from-blue-600 to-indigo-700 p-12 text-center shadow-2xl shadow-blue-500/20">
          <h2 className="text-4xl font-extrabold text-white mb-6">Need a custom technical roadmap?</h2>
          <p className="text-blue-100 mb-10 max-w-2xl mx-auto">Our solution Experts specialize in mission-critical connectivity for Hyderabad's largest IT parks.</p>
          <button className="bg-white text-blue-700 px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-100 transition-all shadow-xl">
            Talk to an Expertise
          </button>
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;