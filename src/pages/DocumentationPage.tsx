import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Globe2,
  ShieldCheck,
  Cpu,
  Users2,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const DocumentationPage = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Hero Banner with overlay image style */}
      <section className="relative h-[70vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background image with gradient overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576731753569-3e93a228048c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Hyderabad night skyline
            alt="Hyderabad skyline"
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Logo / Branding */}
            <div className="mb-8 flex justify-center">
              
                {/* <div className="text-5xl md:text-7xl font-black tracking-tight text-white">
                  S<span className="text-blue-400">T</span>P<span className="text-green-400">L</span>
                </div> */}
            {/* Logo Division - Hero Section */}
                <div className="flex justify-center mb-12 md:mb-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    whileHover={{ scale: 1.05 }}
                    // className="relative group"
                >
                    {/* Main Logo Image */}
                    <img
                    src="/logo.png" // ← Change to your actual logo file path
                    alt="Sudhana Telecommunications Pvt Ltd - STPL Logo"
                    className="h-28 md:h-40 lg:h-48 w-auto object-contain duration-500 rounded-2xl"
                    />

                    {/* Subtle animated glow / pulse effect */}
                    <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl -z-10 opacity-0 group-hover:opacity-70 transition-opacity duration-700 animate-pulse-slow" />

                    {/* Optional shine effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
                </motion.div>
                </div>
              </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 drop-shadow-2xl">
              Empowering Enterprise Connectivity & Digital Infrastructure
            </h1>

            <p className="text-xl md:text-2xl text-slate-200 max-w-4xl mx-auto mb-10 font-light">
              Your Trusted Partner for Secure, Scalable, and High-Performance Digital Solutions
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-blue-600 hover:bg-blue-500 px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center gap-3 shadow-lg shadow-blue-700/30">
                Get Started <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 px-10 py-5 rounded-full font-bold text-lg transition-all">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are + Stats */}
      <section className="px-6 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Who We Are
              </h2>

              <div className="space-y-6 text-lg md:text-xl text-slate-300 leading-relaxed">
                <p>
                  Sudhana Telecommunications Private Limited (STPL) is a leading provider of enterprise-grade connectivity and IT infrastructure solutions.
                </p>
                <p>
                  We specialize in delivering reliable, secure, and scalable digital connectivity to businesses across Hyderabad and Telangana — with a vision to expand nationwide.
                </p>
                <p className="text-blue-400 font-medium">
                  With strong strategic partnerships, carrier-neutral redundancy, 24/7 NOC monitoring, and deep integration in major IT parks, STPL powers seamless operations for enterprises of all sizes.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: "99.99%", label: "Uptime SLA", icon: ShieldCheck },
                { value: "24/7", label: "NOC Monitoring", icon: Cpu },
                { value: "Multiple", label: "Carrier Redundancy", icon: Globe2 },
                { value: "Major IT Parks", label: "Presence", icon: Building2 },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-slate-900/70 border border-slate-700 rounded-2xl p-8 text-center backdrop-blur-sm"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-blue-600/20 flex items-center justify-center mb-4">
                    <stat.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400 text-lg">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Presentation Overview - Modern Horizontal Timeline */}
      <section className="px-6 py-20 md:py-32 bg-gradient-to-b from-slate-950/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Presentation Overview
          </h2>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 relative z-10">
              {[
                { number: "01", title: "Who We Are", icon: Users2, desc: "Our mission, vision & values" },
                { number: "02", title: "Technology Backbone", icon: Cpu, desc: "Core infrastructure & partners" },
                { number: "03", title: "Operational Excellence", icon: ShieldCheck, desc: "24/7 monitoring & support" },
                { number: "04", title: "Enterprise Solutions", icon: Rocket, desc: "Services that drive growth" },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.7 }}
                  className="flex flex-col items-center text-center w-full md:w-72"
                >
                  {/* Circle Number */}
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-700/30 relative z-10">
                    <span className="text-3xl md:text-4xl font-bold text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-full bg-blue-600/20 flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-base">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 md:py-32 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Experience Next-Generation Connectivity?
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-12">
            Partner with Sudhana Telecommunications — your trusted gateway to reliable, secure, and scalable enterprise solutions.
          </p>

          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-12 py-6 rounded-full text-xl font-bold transition-all flex items-center gap-3 mx-auto shadow-2xl shadow-blue-700/30">
            Contact Us Today <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default DocumentationPage;