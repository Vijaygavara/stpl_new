import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('managed_it');

  const services = {
    managed_it: {
      title: "Managed IT Services",
      subtitle: "Full-stack infrastructure lifecycle management and NOC operations.",
      desc: "Architecting resilient IT ecosystems with 99.9% SLA commitments. We optimize server performance and automate hardware resource allocation to eliminate operational bottlenecks.",
      features: ["NOC Monitoring 24/7/365", "L1-L3 Engineering Support", "Vulnerability Management", "Best resolution time"]
    },
    leased_line: {
      title: "Internet Leased Line (ILL)",
      subtitle: "Enterprise-grade symmetrical bandwidth with 1:1 contention.",
      desc: "Dedicated fiber-optic throughput engineered for low-latency data transmission. Our ILL solutions feature multi-homed BGP routing for carrier-grade redundancy.",
      features: ["Symmetrical Throughput", "Static IP Allocation", "Latency Monitoring", "Dual-Path Redundancy"]
    },
    sip_trunking: {
      title: "SIP Trunking Solutions",
      subtitle: "Next-gen VoIP protocols for high-concurrency voice traffic.",
      desc: "Consolidate your voice and data infrastructure over a single IP backbone. We utilize advanced Session Border Controllers (SBC) to ensure HD voice quality and security.",
      features: ["Unlimited Concurrent Calls", "G.729 Codec Optimization", "DID/Toll-Free Integration", "Crystal Clear HD Voice"]
    },
    inbuilding: {
      title: "In-Building Solutions (IBS)",
      subtitle: "High-density RF engineering and signal optimization.",
      desc: "Neutral-host Distributed Antenna Systems (DAS) and Wi-Fi 6 deployments designed to eliminate structural dead zones and support high-density user environments.",
      features: ["Wi-Fi 6 Heatmapping", "DAS Implementation", "Structured Fiber Cabling", "RF Signal Tuning"]
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30">
      
      {/* 1️⃣ SECTION: MAIN BRAND HERO */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072" 
            alt="Infrastructure Network" 
            className="h-full w-full object-cover brightness-[0.25] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/60 via-transparent to-[#020617]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-blue-400"
          >
            Trusted Connectivity Partner
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Everything You Need, <br />
            <span className="text-blue-500">All in One Place.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed font-light"
          >
            Your trusted partner for internet bandwidth, managed networks, and 
            IT infrastructure services engineered for the digital-first enterprise.
          </motion.p>
        </div>
      </section>

      {/* 2️⃣ SECTION: OUR SERVICES INTRODUCTION */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        {/* Subtle radial glow instead of squares */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.15),transparent_70%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black-500/20 bg-black-500/5 px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400">
              Solutions Portfolio
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Service Architecture</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto text-lg md:text-xl text-slate-400 max-w-4xl leading-relaxed"
          >
            High-performance digital infrastructure solutions engineered for scalability, 
            resilience, and 99.9% operational uptime.
          </motion.p>
        </div>
      </section>

      {/* 3️⃣ SECTION: TECHNICAL ARCHITECTURE (INTERACTIVE TABS) */}
      <section className="px-6 pb-32 relative">
        {/* Soft background light */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,1),transparent)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {Object.keys(services).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                  activeTab === key 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' 
                    : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                }`}
              >
                {services[key as keyof typeof services].title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-slate-800/60 bg-slate-900/20 p-8 backdrop-blur-md md:p-16 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 font-mono text-[100px] select-none text-blue-500 leading-none">
                {activeTab.substring(0, 3).toUpperCase()}
              </div>

              <div className="grid gap-12 lg:grid-cols-2 relative z-10">
                <div>
                  <h3 className="mb-4 text-3xl font-bold text-white md:text-5xl tracking-tight">
                    {services[activeTab as keyof typeof services].title}
                  </h3>
                  <p className="mb-8 text-xl font-medium text-blue-400">
                    {services[activeTab as keyof typeof services].subtitle}
                  </p>
                  <p className="mb-8 text-lg leading-relaxed text-slate-400">
                    {services[activeTab as keyof typeof services].desc}
                  </p>
                  
                  <Link to="/contact" className="group flex items-center gap-3 font-bold text-white transition-all hover:text-blue-400">
                    <span className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-800 group-hover:bg-blue-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                    Get in Touch
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 self-center">
                  {services[activeTab as keyof typeof services].features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-xl bg-slate-950/80 p-5 border border-slate-800 transition-colors hover:border-blue-500/50">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                      <span className="text-sm font-mono font-semibold text-slate-200 uppercase tracking-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      
      {/* Technical Footer Status Bar */}
      <div className="border-t border-white/5 bg-slate-950/50 py-4 px-8 hidden md:block">
        <div className="mx-auto max-w-7xl flex justify-between items-center text-[10px] font-mono text-slate-600 uppercase tracking-widest">
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-green-500"></span>
              Uptime: 99.9% SLA
            </span>
            <span>Support: 24/7/365</span>
            <span>Latency: &lt; 20ms</span>
          </div>
          <div className="text-blue-900 font-bold select-none">Sudhana Telecommincations Private limited</div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;