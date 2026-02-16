import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Globe,
  Network,
  Server,
  ShieldCheck,
  Zap,
  PhoneCall,
  Cloud,
  TowerControl as Tower,
  MonitorPlay,
  Headset,
  Settings,
  Cpu,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

const SolutionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("ill");

  // Tier 1: Core Capabilities
  const coreCapabilities = [
    {
      title: "Internet Bandwidth",
      desc: "High-speed, reliable connectivity with scalable plans and 24/7 support.",
      icon: <Zap className="w-6 h-6 text-blue-400" />,
    },
    {
      title: "Managed Networks",
      desc: "End-to-end management and optimization for seamless business operations.",
      icon: <Network className="w-6 h-6 text-blue-400" />,
    },
    {
      title: "IT Infrastructure",
      desc: "Comprehensive solutions including servers, storage, and cloud integration.",
      icon: <Server className="w-6 h-6 text-blue-400" />,
    },
    {
      title: "Physical Security",
      desc: "Server room security and standardized protocols across system environments.",
      icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
    },
  ];

  // Tier 2: Interactive Technical Solutions
  const technicalSolutions = {
    ill: {
      title: "Internet Leased Lines (ILL)",
      desc: "Premium, symmetrical 1:1 bandwidth for mission-critical enterprise data requirements.",
      icon: <Globe className="w-12 h-12 text-blue-400" />,
    },
    telephony: {
      title: "Landline & VoIP",
      desc: "Next-gen voice protocols and crystal-clear landline integration for high-concurrency traffic.",
      icon: <PhoneCall className="w-12 h-12 text-blue-400" />,
    },
    // cloud: {
    //   title: "Cloud Collaboration",
    //   desc: "Unified communication platforms that bridge the gap between remote teams and offices.",
    //   icon: <Cloud className="w-12 h-12 text-blue-400" />,
    // },
    ibs: {
      title: "In-Building Solutions (IBS)",
      desc: "RF engineering and signal optimization to eliminate dead zones in complex structures.",
      icon: <Tower className="w-12 h-12 text-blue-400" />,
    },
    dth: {
      title: "Corporate DTH",
      desc: "Specialized entertainment and news broadcast solutions for corporate environments.",
      icon: <MonitorPlay className="w-12 h-12 text-blue-400" />,
    },
    ops: {
      title: "Support & Infra",
      desc: "24/7 technical support and proactive infrastructure maintenance for zero-downtime.",
      icon: <Headset className="w-12 h-12 text-blue-400" />,
    },
  };

  // Tier 3: Industry Network Architecture
  const industryNetworks = [
    { name: "Carrier & ISP", desc: "Wholesale IP transit and multi-homed BGP routing.", icon: <Globe className="w-8 h-8 text-blue-400" /> },
    { name: "Data Center Interconnect", desc: "Ultra-low latency fiber paths for cloud-on-ramp sync.", icon: <Cpu className="w-8 h-8 text-blue-400" /> },
    { name: "Enterprise SD-WAN", desc: "Agile branch-to-cloud connectivity and secure tunneling.", icon: <Network className="w-8 h-8 text-blue-400" /> },
    { name: "Network Security (MSSP)", desc: "DDoS protection and perimeter defense at the transport layer.", icon: <ShieldAlert className="w-8 h-8 text-blue-400" /> },
  ];

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden selection:bg-blue-500/30"
   
    >
      {/* 🌌 UNIFIED PERSISTENT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] h-[1000px] w-[1000px] rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[800px] w-[800px] rounded-full bg-indigo-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10"
      
      >
        {/* 1️⃣ HERO: CORE CAPABILITIES */}
        <section className="pt-32 pb-20 px-6"
        
                 >
          <div className="mx-auto max-w-7xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400">
                Best Network Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight"
            >
              Network <span className="text-blue-500">Solutions</span>
            </motion.h1>

            <p className="mx-auto text-lg text-slate-400 max-w-2xl mb-16 font-light">
              Explore our comprehensive suite of IT and networking frameworks designed to empower your business.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {coreCapabilities.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                >
                  <div className="mb-4 inline-block p-3 rounded-2xl bg-blue-500/10 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 2️⃣ INTERACTIVE: TECHNICAL EXPLORER */}
        <section className="py-24 px-6 bg-black/20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Technical Architecture</h2>
              <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {Object.keys(technicalSolutions).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                    activeTab === key
                      ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                      : "bg-white/5 border-white/10 text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {technicalSolutions[key as keyof typeof technicalSolutions].title}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-8 md:p-16 backdrop-blur-xl"
              >
                <div className="flex flex-col lg:flex-row items-center gap-12">
                  <div className="flex-1">
                    <div className="mb-6 inline-flex p-5 rounded-3xl bg-blue-600/20 text-blue-400">
                      {React.cloneElement(
                        technicalSolutions[activeTab as keyof typeof technicalSolutions].icon as React.ReactElement,
                        { size: 48 }
                      )}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
                      {technicalSolutions[activeTab as keyof typeof technicalSolutions].title}
                    </h3>
                    <p className="text-xl text-slate-400 leading-relaxed mb-8 font-light italic">
                      {technicalSolutions[activeTab as keyof typeof technicalSolutions].desc}
                    </p>
                    <Link to="/team-support" className="inline-flex items-center gap-3 px-8 py-4">
                    <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all">
                      Deployment Consultation
                    </button>
                    </Link>
                  </div>

                  <div className="flex-1 grid grid-cols-2 gap-4">
                    {[
                      { label: "Uptime", val: "99.9%", icon: <Zap size={20} /> },
                      { label: "Support", val: "24/7/365", icon: <Headset size={20} /> },
                      { label: "Protocol", val: "Carrier-Grade", icon: <Settings size={20} /> },
                      { label: "Security", val: "Tier-3", icon: <ShieldCheck size={20} /> },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-center group hover:border-blue-500/50 transition-colors"
                      >
                        <div className="text-blue-500 mb-2 flex justify-center">{stat.icon}</div>
                        <span className="block text-[10px] font-mono uppercase text-slate-500">{stat.label}</span>
                        <span className="text-white font-bold text-sm tracking-tight">{stat.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 3️⃣ BACKBONE: INDUSTRY GRID */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold text-white mb-12 flex items-center gap-4">
              <span className="h-px w-12 bg-blue-500"></span>
              Backbone Infrastructure
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {industryNetworks.map((sol, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-all"
                >
                  <div className="mb-4 text-blue-400 group-hover:text-blue-300 transition-colors">
                    {React.cloneElement(sol.icon as React.ReactElement, { size: 32 })}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{sol.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed opacity-70 group-hover:opacity-100">
                    {sol.desc}
                  </p>
                  <div className="absolute -bottom-4 -right-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                    {React.cloneElement(sol.icon as React.ReactElement, { size: 100 })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4️⃣ INTEGRATED FOOTER SECTION – Fixed clickable area */}
        <footer className="relative w-full bg-[#020617] overflow-hidden"
      
        >
          {/* TOP SECTION: CONTACT CTA */}
          <section className="relative py-24 px-8 z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] pointer-events-none" />
            <div className="relative mx-auto max-w-7xl">
              <div className="flex flex-col items-start gap-8">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-5xl font-semibold text-white max-w-4xl leading-tight"
                >
                  To build a strong digital foundation for tomorrow,{" "}
                  <span className="text-[#22d3ee] cursor-pointer hover:text-cyan-300 transition-colors">
                    talk to us today
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-slate-400 text-lg md:text-xl max-w-3xl font-light leading-relaxed"
                >
                  Simplify your IT Infrastructure, uncomplicate your processes and make your enterprise’s digital foundation, business and future-ready.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  {/* Fixed: Button now properly wraps Link – full area is clickable */}
                  <Link
                    to="/contact"
                    className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-300 bg-transparent rounded-full border-2 border-[#22d3ee] shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:bg-[#22d3ee] hover:text-[#020617]"
                    aria-label="Contact Us – Get in touch with STPL team"
                  >
                    <span className="relative flex items-center gap-2 pointer-events-none">
                      Contact Us
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </section>

          {/* BOTTOM SECTION: TECHNICAL STATUS BAR */}
          {/* <div className="py-8 border-t border-white/5 bg-black/40 px-8 relative z-20">
            <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono text-slate-500 tracking-[0.3em] uppercase">
              <div className="flex gap-8">
                <span className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  SLA: 99.9% Committed
                </span>
                <span className="hidden md:inline">|</span>
                <span>BGP Multi-Redundancy</span>
              </div>
              <div className="text-blue-500 font-bold">Sudhana Telecommunications Private Limited</div>
            </div>
          </div> */}
        </footer>
      </div>
    </div>
  );
};

export default SolutionsPage;